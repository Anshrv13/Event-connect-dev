import React, { useState } from 'react';
import { SearchIcon } from 'lucide-react';

function AdminAISearch() {
  const flaskServer = import.meta.env.VITE_FLASK_SERVER;
  const [tableData, setTableData] = useState([]);
  const [showTable, setShowTable] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [searchMessage, setSearchMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setShowTable(true);
    setSearchMessage('');
    
    const query = e.target.query.value;
    try {
      const response = await fetch(`${flaskServer}/api/textToMongo`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        const message = `An error has occurred: ${response.status}`;
        throw new Error(message);
      }
      
      const data = await response.json();
      if (Array.isArray(data.result)) {
        setTableData(data.result);
        setSearchMessage('');
      } else {
        setTableData([]);
        setSearchMessage(typeof data.result === 'string' ? data.result : JSON.stringify(data.result));
      }
      console.log(data.result);
    } catch (error) {
      console.error("Error fetching data:", error);
      setSearchMessage("Error fetching search results.");
    } finally {
      setIsLoading(false);
    }
  };

  const renderTableBody = (val) => {
    const keys = Object.keys(val);
    return keys.map((key) => {
      const value = val[key];
      let displayedValue;

      if (value === null || value === undefined) {
        displayedValue = 'null';
      } else if (typeof value === "boolean") {
        displayedValue = value ? "Yes" : "No";
      } else if (value instanceof Date && !isNaN(value)) {
        displayedValue = value.toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' });
      } else if (Array.isArray(value)) {
        displayedValue = value.map((item, index) => {
          if (typeof item === 'object') {
            return <div key={item._id || index} className="text-xs max-w-xs overflow-hidden text-ellipsis">{JSON.stringify(item)}</div>;
          } else {
            return <div key={index}>{item}</div>;
          }
        });
      } else {
        displayedValue = typeof value === 'object' ? JSON.stringify(value) : value;
      }

      return (
        <td key={key} className="px-4 py-2 border border-gray-300 text-sm">
          {displayedValue}
        </td>
      );
    });
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4 md:p-6 bg-[#fcf3d7] rounded-xl shadow-lg">
  <div className="max-w-7xl mx-auto w-full">
    <div className="bg-white rounded-lg shadow-lg p-6 mb-8 w-full">
      <h2 className="text-2xl font-bold text-[#111827] mb-6">RAG Data Search</h2>

      <form 
        method="post" 
        onSubmit={handleSubmit}
        className="flex flex-col md:flex-row gap-4 items-end w-full"
      >
        <div className="flex-grow w-full">
          <label htmlFor="query" className="block text-[#4a5a5b] font-medium mb-2">
            Ask a question about your data:
          </label>
          <input 
            type="text" 
            id="query" 
            name="query" 
            placeholder="e.g., 'Show me all events in Mumbai'" 
            className="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#4a5a5b] focus:border-transparent"
          />
        </div>
        <button 
          type="submit" 
          className="px-6 py-2 bg-[#111827] text-white rounded-md hover:bg-opacity-90 transition-all flex items-center justify-center"
          disabled={isLoading}
        >
          {isLoading ? (
            <span className="inline-block h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
          ) : (
            <SearchIcon className="h-4 w-4 mr-2" />
          )}
          {isLoading ? 'Searching...' : 'Search'}
        </button>
      </form>
    </div>

    {isLoading && (
      <div className="flex justify-center my-8">
        <div className="h-8 w-8 border-4 border-[#4a5a5b] border-t-transparent rounded-full animate-spin"></div>
      </div>
    )}

    <div id="output" className="overflow-auto bg-white rounded-lg shadow-lg w-full">
      {searchMessage && (
        <div className="p-8 text-center text-[#4a5a5b]">
          <p className="text-lg font-medium">{searchMessage}</p>
        </div>
      )}

      {showTable && tableData.length > 0 && (
        <div className="p-4 w-full">
          <h3 className="text-xl font-medium text-[#111827] mb-4">Search Results</h3>
          <div className="overflow-x-auto w-full">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#4a5a5b] text-white">
                  {Object.keys(tableData[0]).map((key, index) => (
                    <th key={index} className="px-4 py-3 text-left font-medium text-sm">
                      {key}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {tableData.map((val, index) => (
                  <tr 
                    key={index} 
                    className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}
                  >
                    {renderTableBody(val)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showTable && !searchMessage && tableData.length === 0 && (
        <div className="p-8 text-center text-[#4a5a5b]">
          <p className="text-lg">No results found. Try a different search query.</p>
        </div>
      )}
    </div>
  </div>
</div>

  );
}

export default AdminAISearch;