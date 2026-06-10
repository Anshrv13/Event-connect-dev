import React, { useEffect, useState } from "react";

const AdminDashboard = () => {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  const [stats, setStats] = useState([
    { title: "Active Users", value: 0 },
    { title: "Active Events", value: 0 },
    { title: "Upcoming Events", value: 0 },
    { title: "Total Users", value: 0 },
    { title: "Event Managers", value: 0 },
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        // Fetch All Users
        const resAllUsers = await fetch(`${baseUrl}/admin/getAllUsers`, { credentials: "include" });
        const allUsers = resAllUsers.ok ? await resAllUsers.json() : [];
        const totalUsersCount = Array.isArray(allUsers) ? allUsers.length : 0;
        const managersCount = Array.isArray(allUsers) ? allUsers.filter(u => u.role === "event manager").length : 0;

        // Fetch Active Users
        const resActiveUsers = await fetch(`${baseUrl}/admin/getActiveUsers`, { credentials: "include" });
        const activeUsers = resActiveUsers.ok ? await resActiveUsers.json() : [];
        const activeUsersCount = Array.isArray(activeUsers) ? activeUsers.length : 0;

        // Fetch Active Events
        const resActiveEvents = await fetch(`${baseUrl}/admin/getActiveEvents`, { credentials: "include" });
        const activeEvents = resActiveEvents.ok ? await resActiveEvents.json() : [];
        const activeEventsCount = Array.isArray(activeEvents) ? activeEvents.length : 0;

        // Fetch Upcoming Events
        const resUpcomingEvents = await fetch(`${baseUrl}/admin/getUpComingEvents`, { credentials: "include" });
        const upcomingEvents = resUpcomingEvents.ok ? await resUpcomingEvents.json() : [];
        const upcomingEventsCount = Array.isArray(upcomingEvents) ? upcomingEvents.length : 0;

        setStats([
          { title: "Active Users", value: activeUsersCount },
          { title: "Active Events", value: activeEventsCount },
          { title: "Upcoming Events", value: upcomingEventsCount },
          { title: "Total Users", value: totalUsersCount },
          { title: "Event Managers", value: managersCount },
        ]);
      } catch (error) {
        console.error("Error fetching admin stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [baseUrl]);

  return (
    <div className="bg-[#4a5a5b] p-6 rounded-xl shadow-lg w-full max-w-4xl min-h-[50vh] mx-auto transition duration-300 flex flex-col justify-center items-center text-center">
      <h1 className="text-[#fcf3d7] pb-12 text-2xl font-bold">Dashboard</h1>
      <div className="w-full overflow-x-auto p-5 bg-gray-300 rounded-xl shadow-md transition duration-300 min-h-[35vh] flex justify-center items-center">
        {loading ? (
          <p className="text-xl text-gray-700">Loading statistics...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 w-full max-w-4xl">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-[#2c3e50] text-white p-5 rounded-lg text-center shadow-md transition transform duration-300 hover:translate-y-[-5px] hover:shadow-lg flex flex-col justify-center min-w-[120px]"
              >
                <h3 className="text-sm font-semibold mb-2">{stat.title}</h3>
                <p className="text-2xl font-bold text-[#fcf3d7]">{stat.value}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
