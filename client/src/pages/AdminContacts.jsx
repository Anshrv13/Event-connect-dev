import React, { useEffect, useState } from "react";

const Contacts = () => {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  const [contacts, setContacts] = useState([]);

  const handleData = async () => {
    try {
      const response = await fetch(`${baseUrl}/admin/getAllContactUs`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });

      if (!response.ok) {
        const data = await response.json();
        console.error("Failed to fetch contact data: ", data.message);
        return;
      }

      const data = await response.json();
      setContacts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching contact data:", error);
      setContacts([]);
    }
  };

  useEffect(() => {
    handleData();
  }, []);

  const headers = contacts.length > 0 ? Object.keys(contacts[0]) : [];

  const renderCell = (value) => {
    if (typeof value === "boolean") {
      return value ? "Yes" : "No";
    } else if (Array.isArray(value)) {
      return value.join(", ");
    } else if (typeof value === "object" && value !== null) {
      return Object.entries(value)
        .map(([key, val]) => `${key}: ${val}`)
        .join(", ");
    }
    return value;
  };

  return (
    <div className="bg-[#4a5a5b] p-6 rounded-xl shadow-lg w-full max-w-5xl min-h-[50vh] mx-auto text-center transition duration-300 flex flex-col justify-center items-center hover:shadow-2xl">
      <h2 className="text-2xl font-bold uppercase tracking-wide mb-4 text-[#fcf3d7]">
        Contact Us
      </h2>
      <div className="w-full max-h-[400px] overflow-y-auto p-5 bg-gray-300 rounded-xl shadow-md transition duration-300">
        {contacts.length === 0 ? (
          <p>No contacts available.</p>
        ) : (
          <table className="w-full rounded-xl overflow-hidden bg-[#fcf3d7] shadow-md border-collapse">
            <thead>
              <tr className="bg-gradient-to-r from-[#2c3e50] to-[#34495e] text-white">
                {headers.map((header) => (
                  <th
                    key={header}
                    className="p-4 border-b-2 border-[#1f2a36] uppercase text-sm font-bold tracking-wide"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {contacts.map((contact, index) => (
                <tr
                  key={index}
                  className="hover:bg-blue-200 transition duration-300 ease-in-out"
                >
                  {headers.map((header) => (
                    <td
                      key={header}
                      className="p-4 border-b border-gray-400 text-gray-800"
                    >
                      {renderCell(contact[header])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Contacts;
