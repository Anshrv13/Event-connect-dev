import React, { useEffect, useState } from "react";

const Feedback = () => {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${baseUrl}/admin/getAllEventFeedbacks`, {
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
        setFeedbacks(data);
      } else {
        setFeedbacks([]);
      }
    } catch (error) {
      console.error("Error fetching feedbacks:", error);
      setFeedbacks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const containerClasses =
    "bg-[#4a5a5b] p-6 rounded-xl shadow-lg w-full max-w-5xl min-h-[50vh] flex flex-col justify-center items-center hover:shadow-2xl";

  return (
    <div className="w-full flex justify-center items-center">
      <div className={containerClasses}>
        <h2 className="text-2xl font-bold uppercase tracking-[1px] mb-5 text-[#fcf3d7]">
          Feedback
        </h2>
        <div className="w-full max-h-[400px] overflow-y-auto p-5 bg-gray-300 rounded-xl shadow-md transition duration-300">
          {loading ? (
            <p className="text-center text-gray-700 font-semibold py-4">Loading feedbacks...</p>
          ) : feedbacks.length === 0 ? (
            <p className="text-center text-gray-700 font-semibold py-4">No feedbacks available.</p>
          ) : (
            <table className="w-full rounded-xl overflow-hidden bg-[#fcf3d7] shadow-md border-collapse">
              <thead>
                <tr className="bg-gradient-to-br from-[#2c3e50] to-[#34495e] text-white">
                  <th className="py-4 px-4 border-b-[3px] border-[#1f2a36] uppercase text-sm">Feedback ID</th>
                  <th className="py-4 px-4 border-b-[3px] border-[#1f2a36] uppercase text-sm">Event ID</th>
                  <th className="py-4 px-4 border-b-[3px] border-[#1f2a36] uppercase text-sm">User ID</th>
                  <th className="py-4 px-4 border-b-[3px] border-[#1f2a36] uppercase text-sm">Comments</th>
                  <th className="py-4 px-4 border-b-[3px] border-[#1f2a36] uppercase text-sm">Rating</th>
                </tr>
              </thead>
              <tbody>
                {feedbacks.map((feedback) => (
                  <tr key={feedback._id} className="transition duration-300 ease hover:bg-[rgba(52,152,219,0.2)] hover:scale-[1.01]">
                    <td className="py-4 px-4 text-left border-b border-gray-300 text-xs font-mono">{feedback._id}</td>
                    <td className="py-4 px-4 text-left border-b border-gray-300 text-xs font-mono">{feedback.eventID}</td>
                    <td className="py-4 px-4 text-left border-b border-gray-300 text-xs font-mono">{feedback.userID}</td>
                    <td className="py-4 px-4 text-left border-b border-gray-300">{feedback.comments || "N/A"}</td>
                    <td className="py-4 px-4 text-left border-b border-gray-300 font-bold">{feedback.rating} ⭐</td>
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

export default Feedback;