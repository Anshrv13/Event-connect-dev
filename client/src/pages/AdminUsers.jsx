import React, { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";

const Users = () => {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  const [users, setUsers] = useState([]);
  const [deleting, setDeleting] = useState(null);

  const handleUserData = async () => {
    try {
      const response = await fetch(`${baseUrl}/admin/getAllUsers`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      if (!response.ok) {
        const data = await response.json();
        console.error("Failed to fetch user data: ", data.message);
        return;
      }
      const data = await response.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching user data:", error);
      setUsers([]);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    setDeleting(id);
    try {
      const response = await fetch(`${baseUrl}/admin/deleteUser/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      if (response.ok) {
        setUsers(prev => prev.filter(u => u._id !== id));
      } else {
        const data = await response.json();
        alert(data.message || 'Failed to delete user');
      }
    } catch (error) {
      console.error("Error deleting user:", error);
    } finally {
      setDeleting(null);
    }
  };

  useEffect(() => {
    handleUserData();
  }, []);

  const displayHeaders = ['Name', 'Email', 'Phone', 'Role', 'Location', 'Active', 'Rating', 'Experience', 'Actions'];

  return (
    <div className="w-full flex justify-center items-center">
      <div className="bg-[#4a5a5b] p-6 rounded-xl shadow-lg w-full max-w-6xl min-h-[50vh] flex flex-col justify-center items-center hover:shadow-2xl">
        <h2 className="text-2xl font-bold uppercase tracking-[1px] mb-5 text-[#fcf3d7]">
          Users
        </h2>
        <div className="w-full max-h-[500px] overflow-auto p-5 bg-gray-300 rounded-xl shadow-md transition duration-300">
          {users.length === 0 ? (
            <p className="text-center text-gray-700 font-semibold py-4">No users available.</p>
          ) : (
            <table className="w-full mt-2 rounded-xl overflow-hidden bg-[#fcf3d7] shadow-md border-collapse">
              <thead>
                <tr>
                  {displayHeaders.map((header) => (
                    <th key={header} className="bg-gradient-to-br from-[#2c3e50] to-[#34495e] text-white uppercase font-bold py-4 px-4 border-b-[3px] border-[#1f2a36] tracking-[0.8px] text-sm">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id} className="transition duration-300 ease hover:bg-[rgba(52,152,219,0.2)] hover:scale-[1.01]">
                    <td className="py-3 px-4 text-left border-b border-gray-300 font-medium">{user.name}</td>
                    <td className="py-3 px-4 text-left border-b border-gray-300 text-sm">{user.email}</td>
                    <td className="py-3 px-4 text-left border-b border-gray-300 text-sm">{user.phno}</td>
                    <td className="py-3 px-4 text-left border-b border-gray-300">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        user.role === 'admin' ? 'bg-purple-200 text-purple-800' :
                        user.role === 'event manager' ? 'bg-blue-200 text-blue-800' :
                        'bg-green-200 text-green-800'
                      }`}>{user.role}</span>
                    </td>
                    <td className="py-3 px-4 text-left border-b border-gray-300 capitalize text-sm">{user.location || 'N/A'}</td>
                    <td className="py-3 px-4 text-left border-b border-gray-300">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.isActive ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
                        {user.isActive ? 'Yes' : 'No'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-left border-b border-gray-300 text-sm">{user.rating || 'N/A'}</td>
                    <td className="py-3 px-4 text-left border-b border-gray-300 text-sm">{user.experience || 'N/A'}</td>
                    <td className="py-3 px-4 text-left border-b border-gray-300">
                      {user.role !== 'admin' && (
                        <button
                          onClick={() => handleDelete(user._id)}
                          disabled={deleting === user._id}
                          className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors disabled:opacity-50"
                          title="Delete User"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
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

export default Users;
