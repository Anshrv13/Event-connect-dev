import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaUserPlus, FaUserCheck } from "react-icons/fa";
import "../styles/UserEvents.css";
import { useQuery, gql, useMutation } from "@apollo/client";
import { GET_ALL_EVENTS } from "../graphql/queries/queries.js";
import { useSelector } from "react-redux";
import { APPLY_EVENT } from "../graphql/mutations/mutation.js";

function RoleSelectionModal({ event, onClose, onSelectRole, userID }) {
  const [selectedRole, setSelectedRole] = useState("");
  const [applyApplication] = useMutation(gql(APPLY_EVENT));
  const handleSelect = (event) => {
    if (selectedRole && userID){
      applyApplication({ variables: { eventID: event.id, role: selectedRole, applicantID: userID }})
      onSelectRole(selectedRole);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-gray-100 p-8 rounded-lg shadow-lg w-96">
        <h3 className="text-lg font-semibold mb-4 text-center text-primary">
          {event.title}
        </h3>
        <p className="text-secondary text-center mb-2">Location: {event.location}</p>
        <p className="text-secondary text-center mb-4">Host: {event.host.name}</p>

        <select
          className="border border-gray-300 rounded-md p-2 mb-4 w-full"
          onChange={(e) => setSelectedRole(e.target.value)}
        >
          <option value="">Select a Role</option>
          {event.roles.map((role, index) => (
            <option key={index} value={role.role}>
              {role.role}
            </option>
          ))}
        </select>

        <div className="flex justify-between">
          <button
            onClick={onClose}
            className="bg-gray-300 text-black py-2 px-4 rounded-md"
          >
            Cancel
          </button>
          <button
            onClick={() => handleSelect(event)}
            className="bg-blue-500 text-white py-2 px-4 rounded-md"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}

export default function UserEvents() {
  const { loading, error: eventError, data: eventsData, refetch } = useQuery(gql(GET_ALL_EVENTS));
  const [events, setEvents] = useState([]);
  const userID = useSelector((state) => state.user.user.id);
  const [filters, setFilters] = useState({ location: "", role: "", applied: "" });
  const [friends, setFriends] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [currentEvent, setCurrentEvent] = useState(null);

  useEffect(() => {
    if (!eventsData) return;
    const today = new Date()
    let filteredEvents = eventsData?.events.map((event) => ({
          ...event ,
          applied: event.roles.some(
            (role) =>
              role.applicants.some((applicant) => applicant.applicant._id === userID)
          ),
          allRolesFilled: event.roles.every(role => role.selected),
        }))
        .filter((event) => new Date(event.startDate) > today)

    if (filters.location) {
      filteredEvents = filteredEvents.filter((event) =>
        event.location.toLowerCase().includes(filters.location.toLowerCase()) ||
        event.type.toLowerCase().includes(filters.location.toLowerCase()) ||
        event.title.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.role) {
      filteredEvents = filteredEvents.filter((event) =>
        event.roles.some((role) =>
          role.role.toLowerCase().includes(filters.role.toLowerCase())
        )
      );
    }

    if (filters.applied !== "") {
      filteredEvents = filteredEvents.filter(
        (event) => event.applied === (filters.applied === "true")
      );
    }

    setEvents(filteredEvents);
    refetch();
  }, [filters, eventsData, userID]);

  const handleApply = (event) => {
    if (event.allRolesFilled && event.applied) {
      alert("All roles are filled and you have already applied.");
      return;
    }
    setCurrentEvent(event);
    setShowModal(true);
  };

  const handleRoleSelection = (selectedRole) => {
    setEvents((prevEvents) =>
      prevEvents.map((eventItem) =>
        eventItem.id === currentEvent.id
          ? {
              ...eventItem,
              applied: true,
              selectedRole: selectedRole,
            }
          : eventItem
      )
    );
  };

  const uniqueRoles = [
    ...new Set(events.flatMap((event) => event.roles.map((role) => role.role))),
  ]; // list of unique roles
  const handleAddFriend = (id) => {
    console.log(id)
    setFriends((prevFriends) => ({ ...prevFriends, [id]: true }));
  };

  return (
    <div className="min-h-screen p-6 bg-customBg" id="body">
      <h1 className="text-3xl font-bold text-center mb-6" style={{ marginBottom: "20px" }}>
        Upcoming Events
      </h1>
      <div className="flex flex-wrap gap-4 justify-center mb-6">
        <input
          type="text"
          placeholder="Filter by location, type, or title"
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black-500"
          id="custom-input"
        />

        <select
          onChange={(e) => setFilters({ ...filters, role: e.target.value })}
          className="border border-gray-300 rounded-md px-3 py-2"
        >
          <option value="">All Roles</option>
          {uniqueRoles.map((role, index) => (
            <option value={role} key={index}>
              {role}
            </option>
          ))}
        </select>

        <select
          onChange={(e) => setFilters({ ...filters, applied: e.target.value })}
          className="border border-gray-300 rounded-md px-3 py-2"
        >
          <option value="">All Applications</option>
          <option value="true">Applied</option>
          <option value="false">Not Applied</option>
        </select>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            viewport={{ once: true }}
            id="card"
            className="bg-white p-4 rounded-lg shadow-lg border-l-4 border-secondary-500 relative"
          >
            <button
              onClick={() => handleAddFriend(event.host.id)}
              className="absolute top-3 right-3 text-gray-500 hover:text-blue-500 transition-all"
            >
              {friends[event.host.id] ? <FaUserCheck size={20} /> : <FaUserPlus size={20} />}
            </button>

            <h2 className="text-xl font-semibold text-primary">{event.title}</h2>
            <p className="text-secondary">Host: {event.host.name}</p>
            <p className="text-secondary">description: {event.description}</p>
            <p className="text-secondary">Location: {event.location}</p>
            <p className="text-secondary">Type: {event.type}</p>
            <p className="text-secondary">Role: {event.roles.map((role) => role.role).join(", ")}</p>
            <span
              className={`text-sm px-2 py-1 rounded ${
                event.applied ? "bg-green-200 text-green-800" : "bg-red-200 text-red-800"
              }`}
            >
              {event.applied ? "Applied" : "Not Applied"}
            </span>

            {!event.applied && !event.allRolesFilled && (
              <button
                id="applybtn"
                onClick={() => handleApply(event)}
                className="mt-3 block w-full bg-primary text-white py-2 px-4 rounded hover:bg-secondary transition-all"
              >
                Apply Now
              </button>
            )}
            {event.allRolesFilled && (
              <p className="text-sm text-red-500 mt-3">All roles are filled.</p>
            )}
          </motion.div>
        ))}
      </div>

      {/* Modal for role selection */}
      {showModal && (
        <RoleSelectionModal
          event={currentEvent}
          onClose={() => setShowModal(false)}
          onSelectRole={handleRoleSelection}
          userID={userID}
        />
      )}
    </div>
  );
}
