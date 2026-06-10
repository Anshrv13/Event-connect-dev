import React, { useEffect, useState } from "react";
import {
  Calendar as CalendarIcon,
  Users,
  Briefcase,
  Bell,
  Search,
  Paperclip,
  Info,
  X,
  Edit3,
  Mic,
  Clock,
  MapPin,
  User as UserIcon,
  UserCheck,
  FileText,
  Image,
  User,
} from "lucide-react";
import { gql, useMutation, useQuery } from "@apollo/client";
import { CREATE_EVENT, DELETE_EVENT, EDIT_EVENT, UPDATE_APPLICANT_STATUS } from "../graphql/mutations/mutation";
import { useSelector } from "react-redux";
import { GET_USER_EVENTS } from "../graphql/queries/queries";

let userDetails

/* -------------------------------- STATS CARD -------------------------------- */
const StatsCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white rounded-lg shadow p-6 transition-all duration-300">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-600">{label}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
      <Icon style={{ color: color }} className="h-8 w-8" />
    </div>
  </div>
);

/* -------------------------------- EVENT TABLE -------------------------------- */
const EventTable = ({ events, onEdit, onDelete }) => (
  <div className="bg-white rounded-lg shadow mb-8 overflow-hidden">
    <div className="px-6 py-4 border-b border-gray-200">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-900">Upcoming Events</h2>
      </div>
    </div>
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Event
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Date
            </th>
            {/* <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th> */}
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Positions
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {events.filter(event => new Date(event.startDate) > new Date()).map((event, key) => (
            <tr
              key={key}
              className="transition-all duration-200 hover:bg-gray-100"
            >
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-gray-900">
                  {event.title}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-500">
                  {new Date(event.startDate).toLocaleDateString()}
                </div>
              </td>
              {/* <td className="px-6 py-4 whitespace-nowrap">
                <span
                  className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    event.startDate === "active"
                      ? "bg-green-100 text-green-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {event.status}
                </span>
              </td> */}
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-900">
                  {event.roles.filter(role => role.selected !== null).length}/{event.roles.length}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button
                  onClick={() => onEdit(event)}
                  className="text-blue-600 hover:text-blue-900 mr-4 transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(event.id)}
                  className="text-red-600 hover:text-red-900 transition-colors"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

/* ----------------------------- APPLICATION TABLE ------------------------------ */
const ApplicationTable = ({ applications, onUpdateStatus }) => (
  <div className="bg-white rounded-lg shadow overflow-hidden">
    <div className="px-6 py-4 border-b border-gray-200">
      <h2 className="text-lg font-semibold text-gray-900">
        Recent Applications
      </h2>
    </div>
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Applicant
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Role
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Event
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Experience
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {applications.map(application => (
              <tr key={application._id} className="transition-all duration-200 hover:bg-gray-100">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {application.name || "No Name"}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">{application.role || "No Role"}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">{application.event || "No Event"}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">{application.experience || "No Experience"}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      application.status === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : application.status === "rejected"
                        ? "bg-red-100 text-red-800"
                        : "bg-green-100 text-green-800"
                    }`}
                  >
                    {application.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button
                    onClick={() => onUpdateStatus(application.eventID, application.role, application._id, "rejected")}
                    className="text-red-600 hover:text-red-900 mr-4 transition-colors"
                  >
                    Reject
                  </button>
                  <button
                    onClick={() => onUpdateStatus(application.eventID, application.role, application._id, "accepted")}
                    className="text-green-600 hover:text-green-900 transition-colors"
                  >
                    Accept
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  </div>
);

/* ---------------------------- ADD EVENT MODAL (Black/White) ---------------------------- */
const AddEventModal = ({ onClose, onAdd }) => {
  const [createEvent] = useMutation(gql(CREATE_EVENT));
  userDetails = useSelector((state) => state.user.user);
  const [roles, setRoles] = useState([]);

  const handleRoleChange = (e) => {
    if (e.key === "Enter" && e.target.value.trim() !== "") {
      e.preventDefault()
      setRoles([...roles, {role: e.target.value.trim().toLowerCase() }]); // role:{ selected: null, status: "pending", applicants: []}
      e.target.value = "";
    }
  }

  const removeRole = (index) => {
    const newRoles = [...roles];
    newRoles.splice(index, 1);
    setRoles(newRoles);
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData(e.target);

      const newEvent = {
        title: formData.get("event_name"),
        description: formData.get("event_description"),
        type: formData.get("event_type"),
        host: userDetails.id,
        location: formData.get("event_location"),
        totalDays: Number(formData.get("no_of_days")),
        workHours: Number(formData.get("hours_to_work")),
        payRate: Number(formData.get("event_pay_rate")),
        startDate: formData.get("event_start_date"),
        endDate: formData.get("event_end_date"),
        roles: roles,
        image: formData.get("event_image") || null,
      };

      const result = await createEvent({ variables: newEvent });
      if(!result) console.log(result)
      if(result) console.log("Event Created")

      if (onAdd) onAdd(newEvent);
      if (onClose) onClose();
      
    } catch (error) {
      console.error("Error adding event", error);
    }

    
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Solid Black Overlay */}
      <div
        className="absolute inset-0 bg-black opacity-50"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-4xl mx-4 my-8 p-8 transition-all duration-300 transform scale-95">
        {/* Close Icon */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-2xl font-semibold mb-6 text-black">CREATE EVENT</h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[80vh] overflow-y-auto"
        >
          {/* EVENT NAME */}
          <div>
            <label className="block text-sm font-medium text-black">
              Event Name
            </label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <Edit3 className="w-5 h-5 text-gray-400" />
              </div>
              <input
                name="event_name"
                type="text"
                placeholder="Music Awards"
                required
                className="pl-8 pr-2 border border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
          </div>

          {/* EVENT DESCRIPTION */}
          <div>
            <label className="block text-sm font-medium text-black">
              Event Description
            </label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <FileText className="w-5 h-5 text-gray-400" />
              </div>
              <input
                name="event_description"
                type="text"
                placeholder="About Event"
                required
                className="pl-8 pr-2 border border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
          </div>

          {/* EVENT TYPE */}
          <div>
            <label className="block text-sm font-medium text-black">
              Event Type
            </label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <Info className="w-5 h-5 text-gray-400" />
              </div>
              <input
                name="event_type"
                type="text"
                placeholder="Conference, Party, etc."
                required
                className="pl-8 pr-2 border border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
          </div>

          {/* EVENT HOST */}
          <div>
            <label className="block text-sm font-medium text-black">
              Event Host
            </label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <User className="w-5 h-5 text-gray-400" />
              </div>
              <input
                name="event_host"
                type="text"
                value = {userDetails.name} 
                placeholder="About Event"
                disabled
                className="pl-8 pr-2 border cursor-not-allowed border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
          </div>

          {/* EVENT LOCATION */}
          <div>
            <label className="block text-sm font-medium text-black">
              Event Location
            </label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <MapPin className="w-5 h-5 text-gray-400" />
              </div>
              <input
                name="event_location"
                type="text"
                placeholder="New York City"
                required
                className="pl-8 pr-2 border border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
          </div>

          {/* NO OF DAYS */}
          <div>
            <label className="block text-sm font-medium text-black">
              No. of Days
            </label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <CalendarIcon className="w-5 h-5 text-gray-400" />
              </div>
              <input
                name="no_of_days"
                type="number"
                placeholder="3"
                required
                className="pl-8 pr-2 border border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
          </div>

          {/* HOURS TO WORK */}
          <div>
            <label className="block text-sm font-medium text-black">
              Hours to Work
            </label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <Clock className="w-5 h-5 text-gray-400" />
              </div>
              <input
                name="hours_to_work"
                type="number"
                placeholder="8"
                required
                className="pl-8 pr-2 border border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
          </div>

          {/* EVENT PAY RATE */}
          <div>
            <label className="block text-sm font-medium text-black">
              Event Pay Rate
            </label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <span className="text-gray-400 font-bold">₹</span>
              </div>
              <input
                name="event_pay_rate"
                type="number"
                placeholder="100"
                required
                className="pl-8 pr-2 border border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
          </div>

          {/* EVENT START DATE */}
          <div>
            <label className="block text-sm font-medium text-black">
              Event Start Date
            </label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <CalendarIcon className="w-5 h-5 text-gray-400" />
              </div>
              <input
                name="event_start_date"
                type="date"
                required
                className="pl-8 pr-2 border border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
          </div>

          {/* EVENT END DATE */}
          <div>
            <label className="block text-sm font-medium text-black">
              Event End Date
            </label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <CalendarIcon className="w-5 h-5 text-gray-400" />
              </div>
              <input
                name="event_end_date"
                type="date"
                required
                className="pl-8 pr-2 border border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
          </div>

          {/* ROLE */}
          <div>
            <label className="block text-sm font-medium text-black">Roles</label>
            <div className="relative mt-1 flex items-center">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <UserCheck className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type="text"
                onKeyDown={handleRoleChange}
                placeholder="Press Enter to add roles"
                className="pl-8 pr-2 border border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
            <div className="mt-2 flex flex-wrap">
              {roles.map((role, index) => (
                <div
                  key={index}
                  className="flex items-center bg-gray-200 rounded-full px-3 py-1 mr-2 mb-2"
                >
                  <span className="text-sm text-black">{role.role}</span>
                  <button
                    type="button"
                    onClick={() => removeRole(index)}
                    className="ml-2 text-red-600 hover:text-red-800 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* EVENT IMAGE */}
          <div>
            <label className="block text-sm font-medium text-black">
              Event Image
            </label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <Image className="w-5 h-5 text-gray-400" />
              </div>
              <input
                name="event_image"
                type="file"
                placeholder="About Event"
                className="pl-8 pr-2 border border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <div className="md:col-span-2 flex justify-end mt-4">
            <button
              type="submit"
              className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition-colors"
            >
              CREATE EVENT
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ---------------------------- EDIT EVENT MODAL (All Fields + Black/White) ---------------------------- */
const EditEventModal = ({ event, onClose, onEdit }) => {
  const [editEvent] = useMutation(gql(EDIT_EVENT))
  const [roles, setRoles] = useState(event.roles.map(role => ({role: role.role, selected: role.selected?._id, applicants: role.applicants || [] })) || []);

  const handleRoleChange = (e) => {
    if (e.key === "Enter" && e.target.value.trim() !== "") {
      e.preventDefault()
      setRoles([...roles, {role: e.target.value.trim().toLowerCase(), selected: null, applicants: []}]); 
      e.target.value = "";
    }
  }

  const removeRole = (index) => {
    const newRoles = [...roles];
    newRoles.splice(index, 1);
    setRoles(newRoles);
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const updatedEvent = {
      title: formData.get("event_name"),
      description: formData.get("event_description"),
      type: formData.get("event_type"),
      eventID: event.id,
      location: formData.get("event_location"),
      totalDays: Number(formData.get("no_of_days")),
      workHours: Number(formData.get("hours_to_work")),
      payRate: Number(formData.get("event_pay_rate")),
      startDate: formData.get("event_start_date"),
      endDate: formData.get("event_end_date"),
      roles: roles,
      // image: formData.get("event_image") || null,
    };

    const result = await editEvent({ variables: updatedEvent });
    if(!result) console.log(result)
    if(result) console.log("Event updated")

    if (onEdit) onEdit(event.id, updatedEvent);
    if (onClose) onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Solid Black Overlay */}
      <div
        className="absolute inset-0 bg-black opacity-50"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-4xl mx-4 my-8 p-8 transition-all duration-300 transform scale-95">
        {/* Close Icon */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-2xl font-semibold mb-6 text-black">EDIT EVENT</h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[80vh] overflow-y-auto"
        >
          {/* EVENT NAME */}
          <div>
            <label className="block text-sm font-medium text-black">
              Event Name
            </label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <Edit3 className="w-5 h-5 text-gray-400" />
              </div>
              <input
                name="event_name"
                type="text"
                defaultValue={event.title}
                required
                className="pl-8 pr-2 border border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
          </div>

          {/* EVENT NAME */}
          <div>
            <label className="block text-sm font-medium text-black">
              Event Description
            </label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <Edit3 className="w-5 h-5 text-gray-400" />
              </div>
              <input
                name="event_description"
                type="text"
                defaultValue={event.description}
                required
                className="pl-8 pr-2 border border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
          </div>

          {/* EVENT TYPE */}
          <div>
            <label className="block text-sm font-medium text-black">
              Event Type
            </label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <Info className="w-5 h-5 text-gray-400" />
              </div>
              <input
                name="event_type"
                type="text"
                defaultValue={event.type}
                required
                className="pl-8 pr-2 border border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
          </div>

          {/* EVENT LOCATION */}
          <div>
            <label className="block text-sm font-medium text-black">
              Event Location
            </label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <MapPin className="w-5 h-5 text-gray-400" />
              </div>
              <input
                name="event_location"
                type="text"
                defaultValue={event.location}
                required
                className="pl-8 pr-2 border border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
          </div>

          {/* EVENT HOST */}
          <div>
            <label className="block text-sm font-medium text-black">
              Event Host
            </label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <UserIcon className="w-5 h-5 text-gray-400" />
              </div>
              <input
                name="event_host"
                type="text"
                defaultValue={event.host.name}
                disabled
                className="pl-8 pr-2 border cursor-not-allowed border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
          </div>

          {/* NO OF DAYS */}
          <div>
            <label className="block text-sm font-medium text-black">
              No. of Days
            </label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <CalendarIcon className="w-5 h-5 text-gray-400" />
              </div>
              <input
                name="no_of_days"
                type="number"
                defaultValue={event.totalDays}
                required
                className="pl-8 pr-2 border border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
          </div>

          {/* HOURS TO WORK */}
          <div>
            <label className="block text-sm font-medium text-black">
              Hours to Work
            </label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <Clock className="w-5 h-5 text-gray-400" />
              </div>
              <input
                name="hours_to_work"
                type="number"
                defaultValue={event.workHours}
                required
                className="pl-8 pr-2 border border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
          </div>

          {/* EVENT PAY RATE */}
          <div>
            <label className="block text-sm font-medium text-black">
              Event Pay Rate
            </label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <span className="text-gray-400 font-bold">₹</span>
              </div>
              <input
                name="event_pay_rate"
                type="number"
                defaultValue={event.payRate}
                required
                className="pl-8 pr-2 border border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
          </div>

          {/* EVENT START DATE */}
          <div>
            <label className="block text-sm font-medium text-black">
              Event Start Date
            </label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <CalendarIcon className="w-5 h-5 text-gray-400" />
              </div>
              <input
                name="event_start_date"
                type="date"
                defaultValue={new Date(event.startDate).toISOString().split('T')[0]}
                required
                className="pl-8 pr-2 border border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
          </div>

          {/* EVENT END DATE */}
          <div>
            <label className="block text-sm font-medium text-black">
              Event End Date
            </label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <CalendarIcon className="w-5 h-5 text-gray-400" />
              </div>
              <input
                name="event_end_date"
                type="date"
                defaultValue={new Date(event.endDate).toISOString().split('T')[0]}
                required
                className="pl-8 pr-2 border border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
          </div>

          {/* ROLE */}
          <div>
            <label className="block text-sm font-medium text-black">Roles</label>
            <div className="relative mt-1 flex items-center">
              <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                <UserCheck className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type="text"
                onKeyDown={handleRoleChange}
                placeholder="Press Enter to add roles"
                className="pl-8 pr-2 border border-black rounded-md w-full p-2 focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
              />
            </div>
            <div className="mt-2 flex flex-wrap">
              {roles.map((role, index) => (
                <div
                  key={index}
                  className="flex items-center bg-gray-200 rounded-full px-3 py-1 mr-2 mb-2"
                >
                  <span className="text-sm text-black">{role.role}</span>
                  <button
                    type="button"
                    onClick={() => removeRole(index)}
                    className="ml-2 text-red-600 hover:text-red-800 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <div className="md:col-span-2 flex justify-end mt-4">
            <button
              type="submit"
              className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition-colors"
            >
              UPDATE EVENT
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ------------------------- MAIN DASHBOARD COMPONENT ------------------------- */
const EventManagerDashboard = () => {
  const userID = useSelector((state) => state.user.user.id)
  const [activeTab, setActiveTab] = useState("overview");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAddEventModal, setShowAddEventModal] = useState(false);
  const [showEditEventModal, setShowEditEventModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [eventSearch, setEventSearch] = useState("");
  const [appSearch, setAppSearch] = useState("");
  const [events, setEvents] = useState([])
  const [applications, setApplications] = useState([])

  const [UpdateApplicantStatus] = useMutation(gql(UPDATE_APPLICANT_STATUS))

  const {loading, error, data, refetch} = useQuery(gql(GET_USER_EVENTS),{
    variables: { userID: userID}
  }) 
  
  useEffect(() => {
    if(data){
      setEvents(data?.userEvents)
      const allApplicants = data?.userEvents?.flatMap(event => event.roles.flatMap(role =>
         role.applicants?.map(applicant => ({
          ...applicant.applicant,
          status: applicant.status,
          event: event.title,
          role: role.role,
          eventID: event.id,
          appliedAt: applicant.appliedAt
         })
        )))
      setApplications(allApplicants)
    } 
  }, [data])
    
  if(error) console.log("No events created: ",error.message)

  const notifications = [
    {
      id: 1,
      type: "application",
      message: "New application received for Summer Music Festival",
      time: "5 minutes ago",
    },
    {
      id: 2,
      type: "update",
      message: "Event staff confirmed availability for Tech Conference",
      time: "1 hour ago",
    },
  ];

  // Stats
  const date = new Date()
  const twoDaysAgo = new Date();
  twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);

  const stats = {
    totalEvents: events.length,
    activeEvents: events?.filter((event) => new Date(event.startDate) <= date && new Date(event.endDate) >= date ).length,
    pendingApplications: applications.filter(app => app.status === "pending").filter(app => new Date(app?.appliedAt) >= twoDaysAgo).length
  };
  
  // Filtered data
  const filteredEvents = events.filter((event) =>
    (event.title)
      .toLowerCase()
      .includes(eventSearch.toLowerCase())
  )
  const filteredApplications = applications.filter((applicant) =>
    applicant.name && applicant.name.toLowerCase().includes(appSearch.toLowerCase())
  );

  const recentApplications = applications.filter((applicant) => {
    const twoDaysAgo = new Date();
    twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
    return new Date(applicant.appliedAt) >= twoDaysAgo;
  });

  // CRUD operations
  const addEvent = (newEvent) => {
    setEvents([...events, { id: events.length + 1, ...newEvent }]);
    setShowAddEventModal(false);
    refetch()
  };

  const editEvent = (id, updatedEvent) => {
    setEvents(
      events.map((event) =>
        event.id === id ? { ...event, ...updatedEvent } : event
      )
    );
    setShowEditEventModal(false);
    setSelectedEvent(null);
    refetch()
  };

  const [DeleteEvent] = useMutation(gql(DELETE_EVENT))
  const deleteEvent = async (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      const result = await DeleteEvent({ variables: {eventID: id} })
      if (result.data.deleteEvent) {
        setEvents(events.filter((event) => event.id !== id));
        refetch()
      }
      console.log(result)
    }
  };

  const updateApplicationStatus = async (eventID, role, applicantID, newStatus) => {
    const result = await UpdateApplicantStatus({variables: {eventID: eventID, role: role, applicantID: applicantID, status: newStatus}})
    
    setApplications(
      applications.map((app) =>
        app._id === applicantID ? { ...app, status: newStatus } : app
      )
    );
    refetch()
  };

  return (
    <div
      className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 relative"
      style={{ backgroundColor: "#fcf3d7" }}
    >
      <div className="max-w-7xl mx-auto p-6">
        {activeTab === "overview" && (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <StatsCard
                icon={CalendarIcon}
                label="Total Events"
                value={stats.totalEvents}
                color="#4a5a5b"
              />
              <StatsCard
                icon={Briefcase}
                label="Active Events"
                value={stats.activeEvents}
                color="#4a5a5b"
              />
              <StatsCard
                icon={Users}
                label="Pending Applications"
                value={stats.pendingApplications}
                color="#4a5a5b"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Recent Activity Feed */}
              <div className="bg-white rounded-lg shadow p-4">
                <h3 className="text-lg font-semibold text-black mb-2">
                  Recent Activity
                </h3>
                <ul className="divide-y divide-gray-200">
                  {notifications.map((n) => (
                    <li key={n.id} className="py-2">
                      <p className="text-sm text-black">{n.message}</p>
                      <p className="text-xs text-gray-500">{n.time}</p>
                    </li>
                  ))}
                </ul>
              </div>
              {/* Quick Actions */}
              <div className="bg-white rounded-lg shadow p-4 flex flex-col items-center justify-center">
                <h3 className="text-lg font-semibold text-black mb-2">
                  Quick Actions
                </h3>
                <div className="flex space-x-4">
                  <button
                    onClick={() => setShowAddEventModal(true)}
                    className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition-colors"
                  >
                    Add Event
                  </button>
                </div>
              </div>
            </div>

            {/* Event Search & Table */}
            <div className="mb-4">
              <input
                type="text"
                placeholder="Search Events..."
                value={eventSearch}
                onChange={(e) => setEventSearch(e.target.value)}
                className="w-full sm:w-1/3 p-2 border border-[#4a5a5b] rounded-md focus:outline-none focus:ring-2 focus:ring-[#4a5a5b] transition-all"
              />
            </div>
            <div className="mb-8">
              <EventTable
                events={filteredEvents}
                onEdit={(event) => {
                  setSelectedEvent(event);
                  setShowEditEventModal(true);
                }}
                onDelete={deleteEvent}
              />
            </div>
            {/* Applications Table */}
            <div className="mb-4">
              <input
                type="text"
                placeholder="Search Applications..."
                value={appSearch}
                onChange={(e) => setAppSearch(e.target.value)}
                className="w-full sm:w-1/3 p-2 border border-[#4a5a5b] rounded-md focus:outline-none focus:ring-2 focus:ring-[#4a5a5b] transition-all"
              />
            </div>
            <div>
              <ApplicationTable
                applications={recentApplications}
                onUpdateStatus={updateApplicationStatus}
              />
            </div>
          </>
        )}

        {/* Events Tab */}
        {activeTab === "events" && (
          <>
            <div className="flex flex-col sm:flex-row justify-between items-center mb-4 space-y-4 sm:space-y-0">
              <h2 className="text-2xl font-semibold text-gray-900">Events</h2>
              <div className="flex items-center space-x-4">
                <input
                  type="text"
                  placeholder="Search Events..."
                  value={eventSearch}
                  onChange={(e) => setEventSearch(e.target.value)}
                  className="w-full sm:w-64 p-2 border border-[#4a5a5b] rounded-md focus:outline-none focus:ring-2 focus:ring-[#4a5a5b] transition-all"
                />
                <button
                  onClick={() => setShowAddEventModal(true)}
                  className="px-4 py-2 bg-[#111827] text-white rounded-lg hover:bg-gray-800 transition-transform"
                >
                  Add New Event
                </button>
              </div>
            </div>
            <EventTable
              events={filteredEvents}
              onEdit={(event) => {
                setSelectedEvent(event);
                setShowEditEventModal(true);
              }}
              onDelete={deleteEvent}
            />
          </>
        )}

        {/* Applications Tab */}
        {activeTab === "applications" && (
          <>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Applications
            </h2>
            <div className="mb-4">
              <input
                type="text"
                placeholder="Search Applications..."
                value={appSearch}
                onChange={(e) => setAppSearch(e.target.value)}
                className="w-full sm:w-1/3 p-2 border border-[#4a5a5b] rounded-md focus:outline-none focus:ring-2 focus:ring-[#4a5a5b] transition-all"
              />
            </div>
            <ApplicationTable
              applications={filteredApplications}
              onUpdateStatus={updateApplicationStatus}
            />
          </>
        )}
      </div>
      {/* MODALS */}
      {showAddEventModal && (
        <AddEventModal
          onClose={() => setShowAddEventModal(false)}
          onAdd={addEvent}
        />
      )}
      {showEditEventModal && selectedEvent && (
        <EditEventModal
          event={selectedEvent}
          onClose={() => {
            setShowEditEventModal(false);
            setSelectedEvent(null);
          }}
          onEdit={editEvent}
        />
      )}
    </div>
  );
};

export default EventManagerDashboard;
