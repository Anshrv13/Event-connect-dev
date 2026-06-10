import React, { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";

const Events = () => {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  const [events, setEvents] = useState([]);
  const [deleting, setDeleting] = useState(null);

  const fetchEvents = async () => {
    try {
      const response = await fetch(`${baseUrl}/admin/getAllEvents`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      if (!response.ok) throw new Error("Network response was not ok");
      const data = await response.json();
      setEvents(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this event?')) return;
    setDeleting(id);
    try {
      const response = await fetch(`${baseUrl}/admin/deleteEvent/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      if (response.ok) {
        setEvents(prev => prev.filter(e => e._id !== id));
      } else {
        const data = await response.json();
        alert(data.message || 'Failed to delete event');
      }
    } catch (error) {
      console.error("Error deleting event:", error);
    } finally {
      setDeleting(null);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const now = new Date();
  const getStatus = (event) => {
    if (new Date(event.endDate) < now) return 'completed';
    if (new Date(event.startDate) <= now && new Date(event.endDate) >= now) return 'active';
    return 'upcoming';
  };

  const displayHeaders = ['Title', 'Type', 'Location', 'Host', 'Start Date', 'End Date', 'Pay Rate', 'Roles', 'Status', 'Actions'];

  return (
    <div className="w-full flex justify-center items-center">
      <div className="bg-[#4a5a5b] p-6 rounded-xl shadow-lg w-full max-w-6xl min-h-[50vh] flex flex-col justify-center items-center hover:shadow-2xl">
        <h2 className="text-2xl font-bold uppercase tracking-[1px] mb-5 text-[#fcf3d7]">Events</h2>
        <div className="w-full max-h-[500px] overflow-auto p-5 bg-gray-300 rounded-xl shadow-md transition duration-300">
          {events.length === 0 ? (
            <p className="text-center text-gray-700 font-semibold py-4">No events available.</p>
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
                {events.map((event) => {
                  const status = getStatus(event);
                  return (
                    <tr key={event._id} className="transition duration-300 ease hover:bg-[rgba(52,152,219,0.2)] hover:scale-[1.01]">
                      <td className="py-3 px-4 text-left border-b border-gray-300 font-medium capitalize">{event.title}</td>
                      <td className="py-3 px-4 text-left border-b border-gray-300 text-sm">{event.type}</td>
                      <td className="py-3 px-4 text-left border-b border-gray-300 capitalize text-sm">{event.location}</td>
                      <td className="py-3 px-4 text-left border-b border-gray-300 text-sm">{event.host?.name || 'N/A'}</td>
                      <td className="py-3 px-4 text-left border-b border-gray-300 text-sm">{new Date(event.startDate).toLocaleDateString()}</td>
                      <td className="py-3 px-4 text-left border-b border-gray-300 text-sm">{new Date(event.endDate).toLocaleDateString()}</td>
                      <td className="py-3 px-4 text-left border-b border-gray-300 text-sm">₹{event.payRate}/hr</td>
                      <td className="py-3 px-4 text-left border-b border-gray-300 text-sm">{event.roles?.map(r => r.role).join(', ') || 'N/A'}</td>
                      <td className="py-3 px-4 text-left border-b border-gray-300">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          status === 'completed' ? 'bg-red-200 text-red-800' :
                          status === 'active' ? 'bg-green-200 text-green-800' :
                          'bg-yellow-200 text-yellow-800'
                        }`}>{status}</span>
                      </td>
                      <td className="py-3 px-4 text-left border-b border-gray-300">
                        <button
                          onClick={() => handleDelete(event._id)}
                          disabled={deleting === event._id}
                          className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors disabled:opacity-50"
                          title="Delete Event"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Events;
