import React, { useEffect, useState } from "react";
import { CheckCircle } from 'lucide-react'
import ErrorModal from "../components/ErrorModal"
import { useNavigate } from "react-router-dom"
import "../styles/UserHome.css";
import { useQuery, useMutation, gql } from "@apollo/client";
import { GET_ALL_EVENTS } from "../graphql/queries/queries";
import { useSelector } from "react-redux";
import { APPLY_EVENT } from "../graphql/mutations/mutation";

const UserHome = () => {
  const navigate = useNavigate()
  const userDetails = useSelector((state) => state.user.user)
  // Errors component
  const [error, setError] = useState("");
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [showEventModal, setShowEventModal] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [selectedRole, setSelectedRole] = useState(null)
  const [applyDisabled, setApplyDisabled] = useState(false)
  const [activeTab, setActiveTab] = useState('upcoming')
  const [successMsg, setSuccessMsg] = useState('')
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const closeErrorModal = () => {
    setShowErrorModal(false);
    setError("");
  };
  const [events, setEvents] = useState([])
  const [applyEvent] = useMutation(gql(APPLY_EVENT))
  const {loading, error: eventsError, data: eventsData} = useQuery(gql(GET_ALL_EVENTS))
  const [searchQuery, setSearchQuery] = useState({
    searchEvent: "",
    searchLocation: ""
  })
  
  useEffect(() => {
    if(eventsError){
      console.log(eventsError)
      setError(eventsError);
      setShowErrorModal(true);
    } 
      if(eventsData){
      setEvents(eventsData?.events)
    }
  }, [eventsData])
  

  const handleSearchChange = (e) => {
    const {name, value} = e.target
    setSearchQuery((prevState) => ({
      ...prevState,
      [name]: value,
    }))
  }

  const baseUrl = import.meta.env.VITE_BASE_URL

  const handleSearchSubmit = async (e) => {
    if (e) e.preventDefault()
    try {
      const response = await fetch(`${baseUrl}/user/search`,{
        method: 'POST',
        headers:{
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(searchQuery),
        credentials: 'include',
      })

      if (!response.ok) {
        const errorData = await response.json();
        setError(errorData.message);
        setShowErrorModal(true);
        setEvents([]);
        return
      }
      
      const data = await response.json(); 
      console.log("Success: ", data);
      if (Array.isArray(data.data)) {
        setEvents(data.data);
      }

    } catch (error) {
      console.error('Network Error:', error);
    }
  }

  const handleResetSearch = () => {
    setSearchQuery({ searchEvent: "", searchLocation: "" });
    if (eventsData) {
      setEvents(eventsData.events);
    }
  };

  const locationRegex = userDetails.location ? new RegExp(userDetails.location, 'i') : null;

  const hasUserApplied = (event) => {
    return event.roles.some(role => 
      role.applicants.some(app => {
        const appId = typeof app.applicant === 'object' ? (app.applicant?._id || app.applicant?.id) : app.applicant;
        return appId === userDetails.id;
      })
    );
  };

  const handleViewEventDetails = (event) => {
    setShowEventModal(true)
    setSelectedEvent(event)
    setApplyDisabled(event.roles.every(role => role.selected));
  }

  const closeEventModal = () => {
    setShowEventModal(false)
    setSelectedEvent(null)
  }

  const handleApplyEvent = async (event) => {
    const result = await applyEvent({variables: {eventID: event.id, role: selectedRole, applicantID: userDetails.id}})
    console.log(result)
    setSuccessMsg('Application submitted successfully!')
    setShowSuccessModal(true)
    setShowEventModal(false)
    setSelectedRole(null)
    setSelectedEvent(null)
    setTimeout(() => setShowSuccessModal(false), 3000)
    return
  }

  const ViewEventDetailsModal = ({onClose, event}) => {
    if(!event) return null;

    return (
      <div className="fixed z-1000 inset-0 bg-transparent bg-opacity-50 flex items-center justify-center">
        <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
          <h2 className="text-2xl font-bold mb-4">{event.title}</h2>
          {/* <div className="grid grid-cols-2 gap-4"> */}
          <p className="text-neutral-600 mb-4"><strong>Description:</strong> {event.description}</p>
          <p className="text-neutral-600 mb-4"><strong>Type:</strong> {event.type}</p>
          <p className="text-neutral-600 mb-4"><strong>Location:</strong> {event.location}</p>
          <p className="text-neutral-600 mb-4"><strong>Host:</strong> {event.host.name}</p>
          <p className="text-neutral-600 mb-4"><strong>Roles:</strong> {event.roles.map((role) => role.role).join(", ")}</p>
          <p className="text-neutral-600 mb-4"><strong>Roles filled:</strong> {event.roles.filter((role) => role.selected).map(role => role.role).join(", ") || "no roles filled"}</p>
          <p className="text-neutral-600 mb-4"><strong>Start Date:</strong> {new Date(event.startDate).toLocaleDateString("en-us", { month: 'short', day: 'numeric', year: 'numeric' })}</p>
          <p className="text-neutral-600 mb-4"><strong>End Date:</strong> {new Date(event.endDate).toLocaleDateString("en-us", { month: 'short', day: 'numeric', year: 'numeric' })}</p>
          {/* </div> */}
          {hasUserApplied(event) && (
            <div className="mb-4 px-4 py-2 bg-blue-100 text-blue-800 rounded-lg text-sm font-medium">
              ✅ You have already applied for this event
            </div>
          )}
          <div className="mb-4">
            <label htmlFor="roleSelect" className="block text-neutral-600 mb-2"><strong>Select Role:</strong></label>
            <select
              id="roleSelect"
              className="w-full p-2 border border-neutral-300 rounded-lg"
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
            >
              <option value="">Select a role</option>
              {event.roles.map((role, index) => (
                !role.selected && <option key={index} value={role.role} >{role.role}</option>
              )
              )}
            </select>
          </div>
          <div className="flex justify-end mt-4">
          <button className="px-4 py-2 bg-red-500 text-white rounded-lg mr-2" onClick={onClose}>Close</button>
          <button className="px-4 py-2 bg-green-500 text-white rounded-lg" onClick={() => handleApplyEvent(event)} disabled={applyDisabled}>Apply</button>
        </div>
        </div>
      </div>
    )
  }

  const today = new Date()
  const upComingEvents = events.filter( event => (new Date(event.startDate) > today ))
  const pastEvents = events.filter(event => new Date(event.endDate) < today)

  return (
    <div className="h-full text-base-content" id="body">
      <div id="root" className="min-h-screen bg-neutral-50">
        <main id="main" className="pt-0">
          {/* Error Modal */}
          {showErrorModal && <ErrorModal errorMessage={error} onClose={closeErrorModal} />}
          {/* Event Modal */}
          {showEventModal && <ViewEventDetailsModal onClose={closeEventModal} event={selectedEvent} />}
          {showSuccessModal && (
            <div className="fixed top-4 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-bounce">
              <CheckCircle className="w-5 h-5" />
              {successMsg}
            </div>
          )}
          <section id="hero" className="relative min-h-[500px] md:h-[600px] flex items-center justify-center overflow-hidden w-full">
            <img 
              src="/images/mainPage.jpg" 
              alt="Event Connect Hero" 
              className="absolute inset-0 w-full h-full object-cover z-0"
            />
            <div className="absolute inset-0 bg-black/60 z-10" />
            <div className="relative z-20 container mx-auto px-4 text-center text-white flex flex-col items-center max-w-4xl" id="container">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight drop-shadow-lg" id="typewriter">
                Find Your Next Event Opportunity
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl drop-shadow-md">
                Connect with event managers and discover exciting opportunities in your area.
              </p>
              <div className="w-full flex flex-col md:flex-row gap-4 p-4 bg-white/10 backdrop-blur-md rounded-2xl shadow-xl border border-white/20" id="search">
                <div className="flex-1">
                  <input
                    id="inputhome-search"
                    type="text"
                    name="searchEvent"
                    value={searchQuery.searchEvent}
                    onChange={handleSearchChange}
                    placeholder="Search events or jobs"
                    className="w-full p-3 border border-white/30 rounded-xl bg-white text-black placeholder-gray-500 focus:ring-2 focus:ring-[#fcf3d7] focus:outline-none"
                  />
                </div>
                <div className="flex-1">
                  <input
                    id="inputhome-location"
                    type="text"
                    name="searchLocation"
                    value={searchQuery.searchLocation}
                    onChange={handleSearchChange}
                    placeholder="Location"
                    className="w-full p-3 border border-white/30 rounded-xl bg-white text-black placeholder-gray-500 focus:ring-2 focus:ring-[#fcf3d7] focus:outline-none"
                  />
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                  <button className="px-6 py-3 bg-[#fcf3d7] text-[#111827] rounded-xl w-full md:w-auto font-bold hover:bg-opacity-95 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer" onClick={handleSearchSubmit}>
                    Search
                  </button>
                  {(searchQuery.searchEvent || searchQuery.searchLocation || events.length !== eventsData?.events?.length) && (
                    <button type="button" className="px-6 py-3 bg-white/20 hover:bg-white/30 text-white border border-white/30 rounded-xl w-full md:w-auto font-semibold transition-all cursor-pointer" onClick={handleResetSearch}>
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>
          <section id="featured-events" className="py-16">
            <div className="container mx-auto px-4">
              <div className="flex gap-4 mb-8">
                <button
                  className={`px-6 py-2 rounded-lg font-semibold transition-colors ${activeTab === 'upcoming' ? 'bg-[#111827] text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                  onClick={() => setActiveTab('upcoming')}
                >
                  Upcoming Events
                </button>
                <button
                  className={`px-6 py-2 rounded-lg font-semibold transition-colors ${activeTab === 'past' ? 'bg-[#111827] text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                  onClick={() => setActiveTab('past')}
                >
                  Past Events
                </button>
              </div>

              {activeTab === 'upcoming' && (
                <>
                  <h2 className="text-2xl font-bold mb-8">Upcoming Events</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {upComingEvents.length === 0 ? (
                      <div className="col-span-full text-center py-8 text-neutral-500">No Upcoming Events At The Moment</div>
                    ) : (
                      upComingEvents.map((event, key) => (
                        <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-neutral-200" key={key}>
                          <div className="h-48 bg-neutral-300 relative">
                            <small className="font-bold text-white px-3 py-1 bg-black/60 rounded-full absolute top-2 right-2 z-10">{event.type}</small>
                            {hasUserApplied(event) && (
                              <small className="font-bold text-white px-3 py-1 bg-green-600/80 rounded-full absolute top-2 left-2 z-10">✅ Registered</small>
                            )}
                            <img className="w-full h-full object-cover" src={event.image || '/images/music-festival.jpg'} alt={event.title} />
                          </div>
                          <div className="p-4">
                            <h3 className="font-bold mb-2 text-lg capitalize">{event.title}</h3>
                            <p className="text-neutral-600 text-sm mb-1">Host: {event.host.name}</p>
                            <p className="text-neutral-600 text-sm mb-4 capitalize">{event.location}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">{new Date(event.startDate).toLocaleDateString("en-us", {month: 'short', day: 'numeric', year:'numeric'})}</span>
                              <button className="px-4 py-2 border border-neutral-300 rounded-lg text-sm hover:bg-neutral-50 cursor-pointer transition-colors" onClick={() => handleViewEventDetails(event)}>
                                Details
                              </button>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </>
              )}

              {activeTab === 'past' && (
                <>
                  <h2 className="text-2xl font-bold mb-8">Past Events</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {pastEvents.length === 0 ? (
                      <div className="col-span-full text-center py-8 text-neutral-500">No Past Events</div>
                    ) : (
                      pastEvents.map((event, key) => (
                        <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-neutral-200 opacity-80" key={key}>
                          <div className="h-48 bg-neutral-300 relative">
                            <small className="font-bold text-white px-3 py-1 bg-red-600/80 rounded-full absolute top-2 right-2 z-10">Completed</small>
                            <img className="w-full h-full object-cover" src={event.image || '/images/music-festival.jpg'} alt={event.title} />
                          </div>
                          <div className="p-4">
                            <h3 className="font-bold mb-2 text-lg capitalize">{event.title}</h3>
                            <p className="text-neutral-600 text-sm mb-1">Host: {event.host?.name || 'N/A'}</p>
                            <p className="text-neutral-600 text-sm mb-4 capitalize">{event.location}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium text-red-500">Ended: {new Date(event.endDate).toLocaleDateString("en-us", {month: 'short', day: 'numeric', year:'numeric'})}</span>
                              <span className="px-4 py-2 bg-gray-100 text-gray-500 rounded-lg text-sm">Event Finished</span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </>
              )}
            </div>
          </section>
          <section id="job-opportunities" className="py-16 bg-neutral-50">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl font-bold mb-8">
                Latest Job Opportunities
              </h2>
              <div className="grid gap-4">
                <div className="bg-white p-6 rounded-lg shadow-sm" id="job-opportunities-tab">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold mb-2">Event Coordinator</h3>
                      <p className="text-neutral-600 mb-2">
                        LiveNation • Los Angeles, CA
                      </p>
                      <div className="flex gap-2">
                        <span className="px-3 py-1 bg-neutral-100 rounded-full text-sm">
                          Full-time
                        </span>
                        <span className="px-3 py-1 bg-neutral-100 rounded-full text-sm">
                          Remote
                        </span>
                      </div>
                    </div>
                    <button className="px-4 py-2 border border-neutral-300 rounded-lg">
                      Apply Now
                    </button>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm" id="job-opportunities-tab">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold mb-2">Production Assistant {/* role */}</h3>
                      <p className="text-neutral-600 mb-2">
                        EventPro • Miami, FL {/* location */}
                      </p>
                      <div className="flex gap-2">
                        <span className="px-3 py-1 bg-neutral-100 rounded-full text-sm">
                          Contract
                        </span>
                        <span className="px-3 py-1 bg-neutral-100 rounded-full text-sm">
                          On-site
                        </span>
                      </div>
                    </div>
                    <button className="px-4 py-2 border border-neutral-300 rounded-lg">
                      Apply Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;500;600;700;800;900&amp;display=swap"
        rel="stylesheet"
      ></link>
    </div>
  );
};

export default UserHome;
