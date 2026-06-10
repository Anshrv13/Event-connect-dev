import React, { useState, useMemo, useEffect } from "react";
import { Search, Users, Clock, CheckCircle, XCircle } from "lucide-react";
import { gql, useMutation, useQuery } from "@apollo/client";
import { GET_USER_EVENTS } from "../graphql/queries/queries";
import { useSelector } from "react-redux"
import { UPDATE_APPLICANT_STATUS } from "../graphql/mutations/mutation";


const DashboardSummary = ({ applications }) => {
  const total = applications.length;
  const pending = applications.filter(
    (app) => app.status.toLowerCase() === "pending"
  ).length;
  const accepted = applications.filter(
    (app) => app.status.toLowerCase() === "accepted"
  ).length;
  const rejected = applications.filter(
    (app) => app.status.toLowerCase() === "rejected"
  ).length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      <div className="flex items-center bg-white rounded-lg p-4 shadow-md">
        <Users className="w-8 h-8 text-blue-500 mr-3" />
        <div>
          <p className="text-2xl font-bold">{total}</p>
          <p className="text-sm text-gray-600">Total Applications</p>
        </div>
      </div>
      <div className="flex items-center bg-white rounded-lg p-4 shadow-md">
        <Clock className="w-8 h-8 text-yellow-500 mr-3" />
        <div>
          <p className="text-2xl font-bold">{pending}</p>
          <p className="text-sm text-gray-600">Pending</p>
        </div>
      </div>
      <div className="flex items-center bg-white rounded-lg p-4 shadow-md">
        <CheckCircle className="w-8 h-8 text-green-500 mr-3" />
        <div>
          <p className="text-2xl font-bold">{accepted}</p>
          <p className="text-sm text-gray-600">Accepted</p>
        </div>
      </div>
      <div className="flex items-center bg-white rounded-lg p-4 shadow-md">
        <XCircle className="w-8 h-8 text-red-500 mr-3" />
        <div>
          <p className="text-2xl font-bold">{rejected}</p>
          <p className="text-sm text-gray-600">Rejected</p>
        </div>
      </div>
    </div>
  );
};


const ApplicationTable = ({ applications, onUpdateStatus, onViewDetails, indexOffset }) => (
  <div className="bg-white rounded-lg shadow overflow-hidden no-scrollbar fadeIn">
    <div className="px-6 py-4 border-b border-gray-200">
      <h2 className="text-lg font-semibold text-gray-900">Recent Applications</h2>
    </div>
    <div className="overflow-x-auto no-scrollbar">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3">#</th>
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
          {applications.map((app, index) => (
            <tr
              key={index}
              className="transition-transform duration-300 hover:scale-105 hover:shadow-lg"
            >
              <td className="px-4 py-4 whitespace-nowrap">{indexOffset + index + 1}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div
                  className="text-sm font-medium text-gray-900 cursor-pointer hover:text-blue-600 transition-colors"
                  onClick={() => onViewDetails(app)}
                >
                  {app.name}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-500">{app.role}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-500">{app.event}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-500">{app.experience} yrs</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span
                  className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    app.status.toLowerCase() === "pending"
                      ? "bg-yellow-100 text-yellow-800"
                      : app.status.toLowerCase() === "accepted"
                      ? "bg-green-100 text-green-800"
                      : app.status.toLowerCase() === "rejected"
                      ? "bg-red-100 text-red-800"
                      : "bg-blue-100 text-blue-800"
                  } transition-colors duration-300`}
                >
                  {app.status}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button
                  onClick={() => onUpdateStatus(app.eventID, app.role, app._id, "rejected")}
                  className="text-red-600 hover:text-red-900 mr-2 transition-all duration-300 hover:scale-105"
                >
                  Reject
                </button>
                <button
                  onClick={() => onUpdateStatus(app.eventID, app.role, app._id, "accepted")}
                  className="text-green-600 hover:text-green-900 transition-all duration-300 hover:scale-105"
                >
                  Accept
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {/* Inline CSS to hide scrollbars */}
    <style>{`
      .no-scrollbar::-webkit-scrollbar {
        display: none;
      }
      .no-scrollbar {
        -ms-overflow-style: none;
        scrollbar-width: none;
      }
    `}</style>
  </div>
);

// --------------------
// ApplicationDetailsModal Component
// --------------------
const ApplicationDetailsModal = ({ application, onClose }) => {
  if (!application) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 fadeIn bg-transparent">
      <div className="w-full max-w-md p-6 border border-gray-300 rounded-lg bg-gradient-to-br from-yellow-50 to-orange-50 shadow-xl transform transition-transform duration-300 hover:scale-105">
        <h2 className="text-2xl font-bold mb-4">{application.name}</h2>
        <p>
          <strong>Role:</strong> {application.role}
        </p>
        <p>
          <strong>Event:</strong> {application.event}
        </p>
        <p>
          <strong>Experience:</strong> {application.experience} yrs
        </p>
        <p className="mt-4">{application.details}</p>
        <button
          onClick={onClose}
          className="mt-6 w-full bg-gray-800 text-white py-2 rounded hover:bg-gray-700 transition-all duration-300 hover:scale-105"
        >
          Close
        </button>
      </div>
    </div>
  );
};


// --------------------
// ApplicationsPage Component
// --------------------
function ApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [roleFilter, setRoleFilter] = useState("All");
  const [minExperience, setMinExperience] = useState("");
  const [maxExperience, setMaxExperience] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [selectedApplication, setSelectedApplication] = useState(null);
  const userID = useSelector((state) => state.user.user.id)

  const [updateApplicationStatus] = useMutation(gql(UPDATE_APPLICANT_STATUS));
  const {loading , error: applicationsError , data: GetEventApplications, refetch} = useQuery(gql(GET_USER_EVENTS),{
    variables: {userID: userID},
    skip: !userID
  });

  let events = GetEventApplications?.userEvents
  
  useEffect(() => {
    if(userID, GetEventApplications){
      if(applicationsError) console.log(applicationsError)
      const eventDetails = events?.flatMap(event => event.roles.flatMap(role => 
          role?.applicants?.map(applicant => ({
          ...applicant?.applicant,
          event: event.title,
          eventID: event.id,
          title: event.title,
          role: role.role,
          status: applicant.status,
          appliedAt: applicant.appliedAt
      }))))
      setApplications(eventDetails)
    }
  }, [userID, GetEventApplications])
  
  const updateStatus = async ( eventID, role, applicantID, newStatus) => {
    setApplications((prev) =>
      prev.map((app) => (app._id === applicantID ? { ...app, status: newStatus } : app))
    );
  const result = await updateApplicationStatus({variables: {eventID, role, applicantID, status: newStatus}})
  if(result) console.log("success: ",result)
  refetch()
  };

  // Get unique roles for advanced filter
  const uniqueRoles = useMemo(() => {
    const roles = applications.map((app) => app.role);
    return ["All", ...new Set(roles)];
  }, [applications]);

  // Filter applications based on search, status, and advanced filters
  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const matchesSearch =
        app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.event.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        statusFilter === "All" ||
        app.status.toLowerCase() === statusFilter.toLowerCase();
      const matchesRole =
        roleFilter === "All" ||
        app.role.toLowerCase() === roleFilter.toLowerCase();
      const experienceNum = parseInt(app.experience) || 0;
      const matchesMinExp =
        minExperience === "" || experienceNum >= parseInt(minExperience);
      const matchesMaxExp =
        maxExperience === "" || experienceNum <= parseInt(maxExperience);
      return matchesSearch && matchesStatus && matchesRole && matchesMinExp && matchesMaxExp;
    });
  }, [applications, searchTerm, statusFilter, roleFilter, minExperience, maxExperience]);

  // Pagination logic
  const totalPages = Math.ceil(filteredApplications.length / itemsPerPage);
  const paginatedApplications = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredApplications.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredApplications, currentPage]);

  // Export CSV function
  const handleExportCSV = () => {
    const header = ["ID", "Name", "Role", "Event", "Experience", "Status"];
    const rows = filteredApplications.map((app) => [
      app.id,
      app.name,
      app.role,
      app.event,
      app.experience,
      app.status,
    ]);
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [header, ...rows].map((e) => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "applications.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Calculate index offset for pagination
  const indexOffset = (currentPage - 1) * itemsPerPage;

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50 p-8 fadeIn max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-center mb-8">Applications</h1>

      {/* Dashboard Summary */}
      <DashboardSummary applications={applications} />

      {/* Basic Filters */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 space-y-4 md:space-y-0">
        <div className="flex items-center w-full md:w-1/2">
          <Search className="w-5 h-5 text-gray-600 mr-2" />
          <input
            type="text"
            placeholder="Search Applications..."
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select
          className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="pending">Pending</option>
          <option value="accepted">Accepted</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {/* Toggle Advanced Filters & Export CSV */}
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={() => setShowAdvancedFilters((prev) => !prev)}
          className="px-4 py-2 bg-blue-800 text-white rounded hover:bg-blue-700 transition-all duration-300 hover:scale-105"
        >
          {showAdvancedFilters ? "Hide Advanced Filters" : "Show Advanced Filters"}
        </button>
        <button
          onClick={handleExportCSV}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-all duration-300 hover:scale-105"
        >
          Export CSV
        </button>
      </div>

      {showAdvancedFilters && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-900">Role</label>
            <select
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              {uniqueRoles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-900">
              Min Experience (yrs)
            </label>
            <input
              type="number"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300"
              value={minExperience}
              onChange={(e) => setMinExperience(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-900">
              Max Experience (yrs)
            </label>
            <input
              type="number"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300"
              value={maxExperience}
              onChange={(e) => setMaxExperience(e.target.value)}
            />
          </div>
        </div>
      )}

      {/* Application Table */}
      <ApplicationTable
        applications={paginatedApplications}
        onUpdateStatus={updateStatus}
        onViewDetails={(app) => setSelectedApplication(app)}
        indexOffset={indexOffset}
      />

      {/* Pagination Controls */}
      <div className="flex justify-center mt-6 space-x-2">
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            className={`px-4 py-2 rounded transition-all duration-300 ${
              currentPage === index + 1
                ? "bg-blue-900 text-white"
                : "bg-blue-500 text-white hover:bg-blue-600"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>

      {/* Application Details Modal */}
      {selectedApplication && (
        <ApplicationDetailsModal
          application={selectedApplication}
          onClose={() => setSelectedApplication(null)}
        />
      )}

      {/* Inline CSS for custom animations and hiding scrollbars */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

export default ApplicationsPage;
