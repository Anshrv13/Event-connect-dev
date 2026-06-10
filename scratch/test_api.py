import requests
import json

url = "http://localhost:5001/api/textToMongo"

tests = [
    "user rating 5",
    "experience greater than 4",
    "Show me users with rating 5",
    "Show me users with experience greater than 2",
    "Show me events with pay rate greater than 20"
]

for query in tests:
    print(f"\nQuery: {query}")
    try:
        response = requests.post(url, json={"query": query})
        if response.status_code == 200:
            result = response.json().get("result", "")
            if isinstance(result, list):
                print(f"Success! Status: 200, Result Count: {len(result)}")
                if len(result) > 0:
                    print(f"First Item: Name/Title: {result[0].get('name') or result[0].get('title')}, Rating: {result[0].get('rating')}, Experience: {result[0].get('experience')}, PayRate: {result[0].get('payRate')}")
            else:
                print(f"Success! Result Message: {result}")
        else:
            print(f"Failed! Status: {response.status_code}")
    except Exception as e:
        print(f"Error querying API: {e}")
