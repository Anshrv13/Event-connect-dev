from flask import Flask, jsonify, request
from flask_cors import CORS
from pymongo import MongoClient
import json, re, dotenv, os, logging
from bson import ObjectId

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logging.getLogger('werkzeug').setLevel(logging.ERROR)
dotenv.load_dotenv()

app = Flask(__name__)

clientUrl = os.getenv("CLIENT_URL")
CORS(app, origins=clientUrl, methods=["POST"])

# Try to import LangChain and check Ollama availability
USE_FALLBACK = True
try:
    from langchain_ollama import ChatOllama
    from langchain_core.prompts import PromptTemplate
    from langchain_core.output_parsers import StrOutputParser
    import nest_asyncio
    # Test if Ollama is reachable
    test_llm = ChatOllama(model="mistral", verbose=False, temperature=0)
    test_llm.invoke("test")
    USE_FALLBACK = False
    logging.info("Ollama is available. Using LLM-powered search.")
except Exception as e:
    logging.warning(f"Ollama not available ({e}). Using fallback keyword parser.")
    USE_FALLBACK = True


def convert_objectid_to_str(data):
    if isinstance(data, dict):
        return {key: convert_objectid_to_str(value) for key, value in data.items()}
    elif isinstance(data, list):
        return [convert_objectid_to_str(item) for item in data]
    elif isinstance(data, ObjectId):
        return str(data)
    else:
        return data


def fallback_query(query_text, db):
    """Keyword-based fallback parser when Ollama is not available."""
    query_lower = query_text.lower()
    collections = db.list_collection_names()
    logging.info(f"Fallback parser - query: {query_text}")
    logging.info(f"Available collections: {collections}")

    # Map keywords to collection names
    collection_map = {
        'user': 'users',
        'rating': 'users',
        'experience': 'users',
        'cv': 'users',
        'event': 'events',
        'feedback': 'eventfeedbacks',
        'contact': 'contacts',
        'hire': 'hireemployees',
        'performance': 'employeeperformances',
        'employee': 'employeeperformances',
    }

    # Roles keywords - searching for these indicates we want users
    role_keywords = [
        'event manager', 'event co-ordinator', 'event coordinator', 
        'production head', 'production volunteer', 'production volunteers',
        'logistics head', 'logistics volunteer', 'logistics volunteers', 
        'shadow', 'fnb co-ordinater', 'fnb coordinator', 'rsvp', 'hospitality',
        'volunteer', 'admin'
    ]

    target_collection = None
    matched_role = None

    # Check for role keywords first
    for role_kw in role_keywords:
        if role_kw in query_lower:
            target_collection = 'users'
            matched_role = role_kw
            break

    # If no role keyword found, map using collection_map
    if not target_collection:
        for keyword, col_name in collection_map.items():
            if keyword in query_lower:
                if col_name in collections:
                    target_collection = col_name
                    break

    # Extract words and remove stopwords
    stopwords = {
        'show', 'me', 'all', 'the', 'find', 'who', 'is', 'where', 'what', 'of', 'a', 'an', 
        'in', 'at', 'from', 'near', 'with', 'to', 'for', 'and', 'or', 'about', 'get', 'list', 
        'events', 'event', 'users', 'user', 'feedbacks', 'feedback', 'contacts', 'contact', 
        'performances', 'performance', 'hired', 'employees', 'employee', 'please', 'details', 'info',
        'rating', 'experience', 'payrate', 'pay', 'rate', 'workhours', 'work', 'hours', 'totaldays', 
        'total', 'days', 'greater', 'than', 'less', 'equal', 'more', 'above', 'below', 'under', 'least'
    }
    
    words = [re.sub(r"[^\w\s@\.]", "", w).strip() for w in query_text.split()]
    search_terms = [w for w in words if w.lower() not in stopwords and len(w) > 1]

    # Guess collection based on search terms if not specified
    if not target_collection and search_terms:
        # Check users collection for name match
        for term in search_terms:
            if 'users' in collections and db['users'].count_documents({"name": {"$regex": term, "$options": "i"}}) > 0:
                target_collection = 'users'
                break
        if not target_collection:
            # Check events collection for title match
            for term in search_terms:
                if 'events' in collections and db['events'].count_documents({"title": {"$regex": term, "$options": "i"}}) > 0:
                    target_collection = 'events'
                    break

    if not target_collection:
        # Default to events
        target_collection = 'events' if 'events' in collections else collections[0] if collections else None

    if not target_collection:
        return "No collections found in the database."

    logging.info(f"Target collection: {target_collection}")

    # Build filter conditions from the query
    filter_conditions = {}

    # Helper to parse operator and value for numeric filters
    def parse_numeric_operator(operator_str, value):
        if not operator_str:
            return value
        op_str = operator_str.strip()
        if op_str in ['greater than', 'more than', 'above', '>']:
            return {'$gt': value}
        elif op_str in ['greater than or equal to', 'greater than or equal', 'at least', '>=']:
            return {'$gte': value}
        elif op_str in ['less than', 'below', 'under', '<']:
            return {'$lt': value}
        elif op_str in ['less than or equal to', 'less than or equal', '<=']:
            return {'$lte': value}
        return value

    matched_rating_val = None
    matched_exp_val = None
    matched_pay_val = None
    matched_hours_val = None
    matched_days_val = None

    # Check for rating filters
    rating_match = re.search(r'rating\s*(?:of|is|to)?\s*(greater than or equal to|greater than or equal|less than or equal to|less than or equal|greater than|more than|above|less than|below|under|at least|>=|<=|>|<|=)?\s*(\d+)', query_lower)
    if rating_match:
        if not target_collection:
            target_collection = 'users'
        operator = rating_match.group(1)
        val = int(rating_match.group(2))
        matched_rating_val = str(val)
        filter_conditions['rating'] = parse_numeric_operator(operator, val)

    # Check for experience filters
    exp_match = re.search(r'experience\s*(?:of|is|to)?\s*(greater than or equal to|greater than or equal|less than or equal to|less than or equal|greater than|more than|above|less than|below|under|at least|>=|<=|>|<|=)?\s*(\d+)', query_lower)
    if exp_match:
        if not target_collection:
            target_collection = 'users'
        operator = exp_match.group(1)
        val = int(exp_match.group(2))
        matched_exp_val = str(val)
        filter_conditions['experience'] = parse_numeric_operator(operator, val)

    # Check for payrate filters
    pay_match = re.search(r'(?:payrate|pay rate|pay)\s*(?:of|is|to)?\s*(greater than or equal to|greater than or equal|less than or equal to|less than or equal|greater than|more than|above|less than|below|under|at least|>=|<=|>|<|=)?\s*(\d+)', query_lower)
    if pay_match:
        if not target_collection:
            target_collection = 'events'
        operator = pay_match.group(1)
        val = int(pay_match.group(2))
        matched_pay_val = str(val)
        filter_conditions['payRate'] = parse_numeric_operator(operator, val)

    # Check for hours filters
    hours_match = re.search(r'(?:workhours|work hours|hours)\s*(?:of|is|to)?\s*(greater than or equal to|greater than or equal|less than or equal to|less than or equal|greater than|more than|above|less than|below|under|at least|>=|<=|>|<|=)?\s*(\d+)', query_lower)
    if hours_match:
        if not target_collection:
            target_collection = 'events'
        operator = hours_match.group(1)
        val = int(hours_match.group(2))
        matched_hours_val = str(val)
        filter_conditions['workHours'] = parse_numeric_operator(operator, val)

    # Check for days filters
    days_match = re.search(r'(?:totaldays|total days|days)\s*(?:of|is|to)?\s*(greater than or equal to|greater than or equal|less than or equal to|less than or equal|greater than|more than|above|less than|below|under|at least|>=|<=|>|<|=)?\s*(\d+)', query_lower)
    if days_match:
        if not target_collection:
            target_collection = 'events'
        operator = days_match.group(1)
        val = int(days_match.group(2))
        matched_days_val = str(val)
        filter_conditions['totalDays'] = parse_numeric_operator(operator, val)

    # Extract quoted strings for exact matches
    quoted = re.findall(r"['\"]([^'\"]+)['\"]", query_text)

    # Check for status filters
    matched_status = None
    for status in ['pending', 'accepted', 'rejected', 'active', 'completed']:
        if status in query_lower:
            matched_status = status
            if target_collection == 'events':
                filter_conditions['roles.applicants.status'] = status
            elif target_collection in ['hireemployees']:
                filter_conditions['status'] = status
            elif target_collection == 'contacts':
                filter_conditions['status'] = status
            elif target_collection == 'users' and status in ['active']:
                filter_conditions['isActive'] = True

    # Check active/inactive specifically for users
    if target_collection == 'users':
        if 'inactive' in query_lower:
            filter_conditions['isActive'] = False
            matched_status = 'inactive'
        elif 'active' in query_lower:
            filter_conditions['isActive'] = True
            matched_status = 'active'

    # Check for location filters (specific format like 'in Ahmedabad')
    location_keywords = ['in ', 'at ', 'from ', 'near ']
    for kw in location_keywords:
        idx = query_lower.find(kw)
        if idx != -1:
            location_text = query_text[idx + len(kw):].strip().split()[0].strip('.,!?')
            if location_text and len(location_text) > 2 and location_text.lower() not in stopwords:
                if target_collection in ['events', 'users']:
                    filter_conditions['location'] = {'$regex': location_text, '$options': 'i'}
                break

    # Check for title/name search using quoted strings
    if quoted:
        if target_collection == 'events':
            filter_conditions['title'] = {'$regex': quoted[0], '$options': 'i'}
        elif target_collection == 'users':
            filter_conditions['name'] = {'$regex': quoted[0], '$options': 'i'}

    # Check for role filter
    if matched_role and target_collection == 'users':
        filter_conditions['role'] = {'$regex': matched_role, '$options': 'i'}

    # Add general search term filters if filter_conditions is still empty or to refine search
    search_filters = []
    location_val = filter_conditions.get('location', {}).get('$regex', '').lower()
    
    for term in search_terms:
        term_lower = term.lower()
        term_clean = term_lower.rstrip('s')
        
        # Skip matched numeric values
        if matched_rating_val and term == matched_rating_val:
            continue
        if matched_exp_val and term == matched_exp_val:
            continue
        if matched_pay_val and term == matched_pay_val:
            continue
        if matched_hours_val and term == matched_hours_val:
            continue
        if matched_days_val and term == matched_days_val:
            continue

        # Skip if term matches location
        if location_val and (term_clean in location_val or location_val in term_clean):
            continue
            
        # Skip if term matches role
        if matched_role and (term_clean in matched_role or matched_role in term_clean):
            continue
            
        # Skip if term matches status
        if matched_status and (term_clean in matched_status or matched_status in term_clean):
            continue
            
        if target_collection == 'events':
            # Skip if we already filtered on title with the same term
            if 'title' in filter_conditions and term_lower in filter_conditions['title']['$regex'].lower():
                continue
            search_filters.append({
                "$or": [
                    {"title": {"$regex": term, "$options": "i"}},
                    {"description": {"$regex": term, "$options": "i"}},
                    {"location": {"$regex": term, "$options": "i"}},
                    {"type": {"$regex": term, "$options": "i"}},
                    {"roles.role": {"$regex": term, "$options": "i"}}
                ]
            })
        elif target_collection == 'users':
            search_filters.append({
                "$or": [
                    {"name": {"$regex": term, "$options": "i"}},
                    {"email": {"$regex": term, "$options": "i"}},
                    {"role": {"$regex": term, "$options": "i"}},
                    {"location": {"$regex": term, "$options": "i"}}
                ]
            })
        elif target_collection == 'eventfeedbacks':
            search_filters.append({
                "$or": [
                    {"comments": {"$regex": term, "$options": "i"}}
                ]
            })
        elif target_collection == 'employeeperformances':
            search_filters.append({
                "$or": [
                    {"feedback": {"$regex": term, "$options": "i"}}
                ]
            })
        elif target_collection == 'contacts':
            search_filters.append({
                "$or": [
                    {"name": {"$regex": term, "$options": "i"}},
                    {"email": {"$regex": term, "$options": "i"}},
                    {"message": {"$regex": term, "$options": "i"}}
                ]
            })

    if search_filters:
        if len(search_filters) == 1:
            # Merge to avoid nested $and
            filter_conditions.update(search_filters[0])
        else:
            if "$and" in filter_conditions:
                filter_conditions["$and"].extend(search_filters)
            else:
                filter_conditions["$and"] = search_filters

    logging.info(f"Filter conditions: {filter_conditions}")

    # Build projection (exclude sensitive fields)
    projection = {'password': 0, '__v': 0}

    # Execute query
    collection = db[target_collection]
    results = list(collection.find(filter_conditions, projection).limit(50))
    results = [convert_objectid_to_str(doc) for doc in results]

    if results:
        return results
    else:
        return f"No documents found in '{target_collection}' matching your query."


@app.route('/api/textToMongo', methods=['POST'])
def api():
    try:
        data = request.get_json()
        query = data['query']
        logging.info(f"Received query: {query}")

        client_db = MongoClient('localhost', 27017)
        db = client_db['eventProject']

        if USE_FALLBACK:
            result = fallback_query(query, db)
            return jsonify({"result": result})

        # LLM-powered path (when Ollama is available)
        import nest_asyncio
        nest_asyncio.apply()

        collections = db.list_collection_names()
        logging.info(f"Collections in the database: {collections}")
        llm = ChatOllama(model="mistral", verbose=False, temperature=0)

        def get_collection_schema(colls):
            schemas = {}
            for i in colls:
                collection = db[i]
                data_doc = collection.find_one(sort=[('createdAt', -1)])
                if not data_doc:
                    schemas[i] = {}
                    continue
                def infer_field_schema(value):
                    if isinstance(value, list):
                        if value:
                            return f"list of {infer_field_schema(value[0])}"
                        return "list of unknown documents"
                    elif isinstance(value, dict):
                        if value:
                            return {key: infer_field_schema(val) for key, val in value.items()}
                        return "dict of unknown documents"
                    else:
                        return type(value).__name__
                schema = {}
                for key, value in data_doc.items():
                    schema[key] = infer_field_schema(value)
                schemas[i] = schema
            return schemas

        prompt_template = """
        You are a world's best database expert. go through the input thoroughly along with the collections to find the most relevant collection and then only return the collection name(s).
        You are provided with a list of MongoDB collection names: {collections}.
        Based on the input query: {input}, return only the name(s) of the collection that is most relevant.
        Do not include anything else, just the collection name(s).
        YOUR response should be in the format of 'collection_name(s)'
        dont write anything else without any whitespaces.
        if there is no relevant collection then say that there is no relevant collection
        DO NOT ADD WHITESPACE IN YOUR RESPONSES
        NOTE: You will only return the collection name(s) that is included in collections.
        """

        prompt = PromptTemplate(input_variables=["input"], template=prompt_template)
        table_chain = prompt | llm | StrOutputParser()
        result = table_chain.invoke({'input': query, 'collections': collections})
        logging.info(f"Collection(s) found: {result}")

        collections = result.strip().split(",")
        collection_Schema = get_collection_schema(collections)
        logging.info(f"Collection Schema: {collection_Schema}")

        prompt_template2 = """
        You are a world's best database expert.
        Here is the Schema of the collection(s): {{schema}}
        NOTE: If you see any sensitive information like password or bank details, just ignore it.
        Based on the input query: {{input}}, return only the MongoDB query that matches the user's request.
        Just return the MongoDB query in the following format if user has not asked for specific fields:
        db.collection.find({ query conditions })
        NOTE: Use 3 commas to separate the query conditions with field selection
        Also DO NOT include sensitive information like password.
        Just return the MongoDB query in the following format if user has asked for specific fields:
        db.collection.find({ query conditions },,, { field selection })
        You just respond with query nothing else without any whitespaces just the query.
        You will only return ONE MONGO QUERY only ONE.
        """

        prompt2 = PromptTemplate(input_variables=["input"], template=prompt_template2, template_format="jinja2")
        query_chain = prompt2 | llm | StrOutputParser()
        query_string = query_chain.invoke({'input': query, 'schema': collection_Schema})
        query_string = query_string.strip()
        logging.info(f"MongoDB Query: {query_string}")

        def execute_mongo_query(qs):
            try:
                match = re.match(r"db\.(\w+)\.find\((.*)\)", qs.strip())
                if not match:
                    raise ValueError("Query string does not follow the correct format.")
                collection_name = match.group(1)
                query_details = match.group(2).strip()
                parts = query_details.split(",,,")
                if len(parts) < 1:
                    raise ValueError("Query string does not contain valid query conditions.")
                query_conditions = parts[0].strip()
                field_selection = parts[1].strip() if len(parts) == 2 else None
                def fix_quotes(s):
                    return s.replace("'", '"')
                query_conditions_json = fix_quotes(query_conditions)
                field_selection_json = fix_quotes(field_selection) if field_selection else None
                query_conditions_dict = json.loads(query_conditions_json.replace('null', '"null"'))
                field_selection_dict = json.loads(field_selection_json) if field_selection_json else None
                coll = db[collection_name]
                res = coll.find(query_conditions_dict, field_selection_dict)
                result_list = [convert_objectid_to_str(doc) for doc in res]
                if result_list:
                    return result_list
                else:
                    return "No documents found matching the query"
            except Exception as e:
                return f"Error executing the query: {e}"

        result = execute_mongo_query(query_string)
        return jsonify({"result": result})
    except Exception as e:
        return jsonify({"result": "Error occurred: " + str(e)})

if __name__ == '__main__':
    app.run(debug=True, port=5001)