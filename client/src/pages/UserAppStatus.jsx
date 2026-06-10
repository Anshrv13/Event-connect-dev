import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, Clock, CheckCircle, XCircle } from "lucide-react";
import React from "react";
import { useQuery, gql } from "@apollo/client";
import { GET_USER_APPLIED_EVENTS } from "../graphql/queries/queries";
import { useSelector } from "react-redux";

const DashboardSummary = ({ applications, userID }) => {
  const statusCounts = {
    total: applications.length,
    pending: 0,
    accepted: 0,
    rejected: 0,
  };

  applications.forEach((app) => {
    app.roles.forEach((role) => {
      role.applicants.forEach((applicant) => {
        const appId = typeof applicant.applicant === 'object' ? (applicant.applicant?._id || applicant.applicant?.id) : applicant.applicant;
        if (appId === userID) {
          const status = applicant.status.toLowerCase();
          if (status === "pending") statusCounts.pending++;
          if (status === "accepted") statusCounts.accepted++;
          if (status === "rejected") statusCounts.rejected++;
        }
      });
    });
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      <div className="flex items-center bg-white rounded-lg p-4 shadow-md">
        <Users className="w-8 h-8 text-blue-500 mr-3" />
        <div>
          <p className="text-2xl font-bold">{statusCounts.total}</p>
          <p className="text-sm text-gray-600">Total Applications</p>
        </div>
      </div>
      <div className="flex items-center bg-white rounded-lg p-4 shadow-md">
        <Clock className="w-8 h-8 text-yellow-500 mr-3" />
        <div>
          <p className="text-2xl font-bold">{statusCounts.pending}</p>
          <p className="text-sm text-gray-600">Pending</p>
        </div>
      </div>
      <div className="flex items-center bg-white rounded-lg p-4 shadow-md">
        <CheckCircle className="w-8 h-8 text-green-500 mr-3" />
        <div>
          <p className="text-2xl font-bold">{statusCounts.accepted}</p>
          <p className="text-sm text-gray-600">Accepted</p>
        </div>
      </div>
      <div className="flex items-center bg-white rounded-lg p-4 shadow-md">
        <XCircle className="w-8 h-8 text-red-500 mr-3" />
        <div>
          <p className="text-2xl font-bold">{statusCounts.rejected}</p>
          <p className="text-sm text-gray-600">Rejected</p>
        </div>
      </div>
    </div>
  );
};

export default function UserAppStatus() {
  const userID = useSelector((state) => state.user.user.id);

  const { loading, error: applicationsError, data: applicationData } = useQuery(
    gql(GET_USER_APPLIED_EVENTS),
    {
      variables: { userID },
      skip: !userID,
    }
  );

  if (applicationsError) {
    console.log("Error in fetching Application Data: ", applicationsError);
  }

  const applicationsData = applicationData?.userAppliedEvents || [];
  const [applications, setApplications] = useState(applicationsData);

  useEffect(() => {
    setApplications(applicationsData);
  }, [applicationsData]);

  const filteredApplications = applications.map((application) => {
    const filteredRoles = application.roles.filter((role) =>
      role.applicants.some(
        (applicant) => {
          const appId = typeof applicant.applicant === 'object' ? (applicant.applicant?._id || applicant.applicant?.id) : applicant.applicant;
          return appId === userID;
        }
      )
    );
    return {
      ...application,
      roles: filteredRoles,
    };
  });

  return (
    <div className="min-h-screen p-6 bg-customBg">
      <h1 className="text-3xl font-bold text-primary text-center mb-6" style={{ marginBottom: "20px" }}>
        Your Applied Events
      </h1>

      <DashboardSummary applications={filteredApplications} userID={userID} />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredApplications.map((application, index) => (
          <motion.div
            key={application.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-white p-4 rounded-lg shadow-lg border-l-4 hover:bg-secondary border-secondary"
          >
            <h2 className="text-xl font-semibold text-primary">{application.title}</h2>

            <div className="flex items-center justify-between">
              {application.roles.map((role, roleIndex) => (
                role.applicants
                  .filter((applicant) => {
                    const appId = typeof applicant.applicant === 'object' ? (applicant.applicant?._id || applicant.applicant?.id) : applicant.applicant;
                    return appId === userID;
                  })
                  .map((applicant, applicantIndex) => (
                    <span
                      key={`${roleIndex}-${applicantIndex}`}
                      className={`text-sm px-3 py-1 rounded-full font-medium 
                        ${applicant.status.toLowerCase() === "accepted"
                        ? "bg-green-200 text-green-800"
                        : applicant.status.toLowerCase() === "pending"
                        ? "bg-yellow-200 text-yellow-800"
                        : "bg-red-200 text-red-800"}`}
                    >
                      {/* {applicant.status} */}
                      {role.role}
                    </span>
                  ))
              ))}
              <button className="px-4 py-2 border border-neutral-300 rounded-lg text-sm">
                Details
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
