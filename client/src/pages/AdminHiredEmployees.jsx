import React, { useEffect, useState } from "react";

const HiredEmployees = () => {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  const [hiredEmployees, setHiredEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHiredEmployees = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${baseUrl}/admin/getAllHireEmployeeHistory`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();
      if (Array.isArray(data)) {
        setHiredEmployees(data);
      } else {
        setHiredEmployees([]);
      }
    } catch (error) {
      console.error("Error fetching hired employees history:", error);
      setHiredEmployees([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHiredEmployees();
  }, []);

  const containerClasses =
    "bg-[#4a5a5b] p-6 rounded-xl shadow-lg w-full max-w-5xl min-h-[50vh] flex flex-col justify-center items-center hover:shadow-2xl";

  return (
    <div className="w-full flex justify-center items-center">
      <div className={containerClasses}>
        <h2 className="text-2xl font-bold uppercase tracking-[1px] mb-5 text-[#fcf3d7]">
          Hired Employees
        </h2>
        <div className="w-full max-h-[400px] overflow-y-auto p-5 bg-gray-300 rounded-xl shadow-md transition duration-300">
          {loading ? (
            <p className="text-center text-gray-700 font-semibold py-4">Loading hiring history...</p>
          ) : hiredEmployees.length === 0 ? (
            <p className="text-center text-gray-700 font-semibold py-4">No hiring records available.</p>
          ) : (
            <table className="w-full rounded-xl overflow-hidden bg-[#fcf3d7] shadow-md border-collapse">
              <thead>
                <tr>
                  <th className="bg-gradient-to-br from-[#2c3e50] to-[#34495e] text-white uppercase font-bold py-4 px-4 border-b-[3px] border-[#1f2a36] tracking-[0.8px]">
                    Hiring ID
                  </th>
                  <th className="bg-gradient-to-br from-[#2c3e50] to-[#34495e] text-white uppercase font-bold py-4 px-4 border-b-[3px] border-[#1f2a36] tracking-[0.8px]">
                    Employer
                  </th>
                  <th className="bg-gradient-to-br from-[#2c3e50] to-[#34495e] text-white uppercase font-bold py-4 px-4 border-b-[3px] border-[#1f2a36] tracking-[0.8px]">
                    Employee
                  </th>
                  <th className="bg-gradient-to-br from-[#2c3e50] to-[#34495e] text-white uppercase font-bold py-4 px-4 border-b-[3px] border-[#1f2a36] tracking-[0.8px]">
                    Event
                  </th>
                  <th className="bg-gradient-to-br from-[#2c3e50] to-[#34495e] text-white uppercase font-bold py-4 px-4 border-b-[3px] border-[#1f2a36] tracking-[0.8px]">
                    Role
                  </th>
                  <th className="bg-gradient-to-br from-[#2c3e50] to-[#34495e] text-white uppercase font-bold py-4 px-4 border-b-[3px] border-[#1f2a36] tracking-[0.8px]">
                    Hired Date
                  </th>
                  <th className="bg-gradient-to-br from-[#2c3e50] to-[#34495e] text-white uppercase font-bold py-4 px-4 border-b-[3px] border-[#1f2a36] tracking-[0.8px]">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {hiredEmployees.map((record) => (
                  <tr
                    key={record._id}
                    className="transition duration-300 ease hover:bg-[rgba(52,152,219,0.2)] hover:scale-[1.01]"
                  >
                    <td className="py-4 px-4 text-left border-b border-gray-300 text-xs font-mono">
                      {record._id}
                    </td>
                    <td className="py-4 px-4 text-left border-b border-gray-300">
                      {record.employerID ? record.employerID.name : "N/A"}
                    </td>
                    <td className="py-4 px-4 text-left border-b border-gray-300">
                      {record.employeeID ? record.employeeID.name : "N/A"}
                    </td>
                    <td className="py-4 px-4 text-left border-b border-gray-300">
                      {record.eventID ? record.eventID.title : "N/A"}
                    </td>
                    <td className="py-4 px-4 text-left border-b border-gray-300">
                      {record.role || "N/A"}
                    </td>
                    <td className="py-4 px-4 text-left border-b border-gray-300">
                      {new Date(record.hiredDate).toLocaleDateString()}
                    </td>
                    <td
                      className={`py-4 px-4 text-left border-b border-gray-300 font-bold uppercase ${
                        record.status === "active"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {record.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default HiredEmployees;
