import React, { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";

const Employees = () => {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  const [employeeData, setEmployeeData] = useState([]);
  const [deleting, setDeleting] = useState(null);

  const fetchEmployees = async () => {
    try {
      const response = await fetch(`${baseUrl}/admin/getAllEmployeePerformance`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      if (!response.ok) throw new Error("Network response was not ok");
      const data = await response.json();
      setEmployeeData(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;
    setDeleting(id);
    try {
      const response = await fetch(`${baseUrl}/admin/deleteEmployeePerformance/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      if (response.ok) {
        setEmployeeData(prev => prev.filter(e => e._id !== id));
      } else {
        const data = await response.json();
        alert(data.message || 'Failed to delete record');
      }
    } catch (error) {
      console.error("Error deleting employee record:", error);
    } finally {
      setDeleting(null);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const displayHeaders = ['Employee', 'Event', 'Rating', 'Feedback', 'Actions'];

  return (
    <div className="w-full flex justify-center items-center">
      <div className="bg-[#4a5a5b] text-[#fcf3d7] p-6 rounded-xl shadow-lg w-full max-w-5xl min-h-[50vh] flex flex-col items-center justify-center transition duration-300 hover:shadow-2xl">
        <h2 className="text-2xl font-bold uppercase tracking-wide mb-4">Employee Performance</h2>
        {employeeData.length === 0 ? (
          <p className="text-lg">No employee records available.</p>
        ) : (
          <div className="w-full max-h-[500px] overflow-auto p-5 bg-gray-300 rounded-xl shadow-md transition duration-300">
            <table className="w-full border-collapse rounded-lg overflow-hidden bg-[#fcf3d7] shadow-md">
              <thead>
                <tr className="bg-gradient-to-r from-[#2c3e50] to-[#34495e] text-white">
                  {displayHeaders.map((header) => (
                    <th key={header} className="p-4 border-b-2 border-[#1f2a36] uppercase text-sm font-bold">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {employeeData.map((record) => (
                  <tr key={record._id} className="hover:bg-blue-200 transition">
                    <td className="p-4 border-b border-gray-400 text-gray-800 font-medium">
                      {record.employeeID?.name || record.employeeID || 'N/A'}
                    </td>
                    <td className="p-4 border-b border-gray-400 text-gray-800">
                      {record.eventID?.title || record.eventID || 'N/A'}
                    </td>
                    <td className="p-4 border-b border-gray-400 text-gray-800 font-bold">
                      {'⭐'.repeat(record.rating || 0)}
                    </td>
                    <td className="p-4 border-b border-gray-400 text-gray-800 text-sm max-w-xs">
                      {record.feedback || 'N/A'}
                    </td>
                    <td className="p-4 border-b border-gray-400">
                      <button
                        onClick={() => handleDelete(record._id)}
                        disabled={deleting === record._id}
                        className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors disabled:opacity-50"
                        title="Delete Record"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Employees;
