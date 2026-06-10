import React, { useState, useEffect } from 'react';
import { Search, CalendarDays, MapPin, Clock, ChevronRight, ChevronLeft, ChevronDown } from 'lucide-react';
import {useSelector} from 'react-redux'

// Helper functions
const isOngoing = (startDate, endDate) => {
  const today = new Date();
  const start = new Date(startDate);
  const end = new Date(endDate);
  return today >= start && today <= end;
};

const isUpcoming = (startDate) => {
  const today = new Date();
  const start = new Date(startDate);
  return start > today;
};

const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

//
// Custom Filter Dropdown Component
//
const FilterDropdown = ({ options, selected, onChange }) => {
  const [open, setOpen] = useState(false);

  const handleSelect = (optionValue) => {
    onChange(optionValue);
    setOpen(false);
  };

  return (
    <div className="relative inline-block text-left w-full">
      <button 
        type="button" 
        onClick={() => setOpen(!open)}
        className="pl-3 pr-4 py-3.5 border-2 rounded-lg w-full transition-all duration-300 focus:ring-0 shadow-sm bg-[#f9fafb] text-gray-400 flex items-center justify-between"
        style={{
          borderColor: '#e5e7eb'
        }}
      >
        {options.find(opt => opt.value === selected)?.label}
        <ChevronDown size={20} className="ml-2" />
      </button>
      {open && (
        <div className="origin-top-right absolute right-0 mt-2 w-full rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
          <div className="py-1">
            {options
              .filter(option => option.value !== selected)
              .map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleSelect(option.value)}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  {option.label}
                </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

//
// Modal Component for Viewing Event Details
// (Uses the same background and text colors as an event card)
//
const EventDetailsModal = ({ event, onClose }) => {
  if (!event) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div 
        className="absolute inset-0 bg-black opacity-50" 
        onClick={onClose}
      ></div>
      <div
        className="rounded-lg shadow-lg p-6 z-10 max-w-lg w-full"
        style={{
          backgroundColor: 'white',
          color: '#111827'
        }}
      >
        <h3 className="text-2xl font-bold mb-4">{event.title}</h3>
        <img 
          src={event.image} 
          alt={event.event_name} 
          className="w-full h-48 object-cover rounded-md mb-4" 
        />
        <p className="text-gray-600 mb-2">{event.description}</p>
        <p className="text-gray-600 mb-2">
          <strong>Date:</strong> {formatDate(event.startDate)}
          {event.startDate !== event.endData ? ` - ${formatDate(event.endDate)}` : ''}
        </p>
        {/* <p className="text-gray-600 mb-2">
          <strong>Time:</strong> {event.time}
        </p> */}
        <p className="text-gray-600 mb-2">
          <strong>Location:</strong> {event.location}
        </p>
        <button 
          onClick={onClose} 
          className="mt-4 py-2 px-4 bg-[#4a5a5b] text-white rounded-md"
        >
          Close
        </button>
      </div>
    </div>
  );
};

//
// Updated EventCard Component accepting an onViewDetails prop
//
const EventCard = ({ event, onViewDetails }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Custom box shadows with a positive horizontal offset
  const defaultBoxShadow = "5px 10px 15px -3px rgba(0, 0, 0, 0.1), 5px 4px 6px -2px rgba(0, 0, 0, 0.05)";
  const hoverBoxShadow = "5px 20px 25px -5px rgba(0, 0, 0, 0.15), 5px 8px 10px -5px rgba(0, 0, 0, 0.1)";

  return (
    <div 
      className="bg-white rounded-lg overflow-hidden transition-all duration-500 flex flex-col h-full transform hover:-translate-y-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        backgroundColor: 'white',
        boxShadow: isHovered ? hoverBoxShadow : defaultBoxShadow
      }}
    >
      <div className="relative overflow-hidden">
        <img 
          src={event.image} 
          alt={event.title} 
          className="w-full h-64 object-cover transition-transform duration-700 ease-in-out"
          style={{
            transform: isHovered ? 'scale(1.05)' : 'scale(1)'
          }}
        />
        <div className="absolute top-0 right-0 m-3">
          <span className="text-xs font-bold inline-block py-1.5 px-3 rounded-full uppercase text-white bg-opacity-90"
            style={{ backgroundColor: '#4a5a5b' }}>
            {event.type}
          </span>
        </div>
      </div>
      <div className="p-6 flex-grow flex flex-col" style={{ color: '#111827' }}>
        <h3 className="text-2xl font-bold mb-3 transition-colors duration-300">{event.title}</h3>
        <p className="text-gray-600 mb-4 flex-grow line-clamp-3">{event.description}</p>
        
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center text-sm mb-2 transition-all duration-300 hover:translate-x-1" style={{ color: '#4a5a5b' }}>
            <CalendarDays size={18} className="mr-2" />
            <span>{formatDate(event.startDate)}{event.startDate !== event.endDate ? ` - ${formatDate(event.endDate)}` : ''}</span>
          </div>
          {/* <div className="flex items-center text-sm mb-2 transition-all duration-300 hover:translate-x-1" style={{ color: '#4a5a5b' }}>
            <Clock size={18} className="mr-2" />
            <span>{event.time}</span>
          </div> */}
          <div className="flex items-center text-sm transition-all duration-300 hover:translate-x-1" style={{ color: '#4a5a5b' }}>
            <MapPin size={18} className="mr-2" />
            <span>{event.location}</span>
          </div>
        </div>
        
        <button 
          onClick={() => onViewDetails(event)}
          className="mt-4 py-2 px-4 rounded-md font-medium text-white transition-all duration-300 transform flex items-center justify-center"
          style={{ backgroundColor: '#4a5a5b' }}
        >
          View Details
          <ChevronRight size={16} className="ml-1" />
        </button>
      </div>
    </div>
  );
};

//
// Main EventListingPage Component
//
const EventListPage = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [myEvents, setMyEvents] = useState(false)
  const [showEventBtn, setShowEventBtn] = useState(false)
  const userID = useSelector(state => state.user.user.id)
  const eventsPerPage = 6;
  const baseUrl = import.meta.env.VITE_BASE_URL
  
  const getAllEvents = async () => {
    try {
        const response = await fetch(`${baseUrl}/eventManager/getAllEvents`,{ 
            method: 'GET',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            }
        })
        if(!response.ok){
            const error = await response.json()
            return console.log("Error: ", error)
        }
        const data = await response.json()
        setEvents(data.getEvents)
        setFilteredEvents(data.getEvents);
    } catch (error) {
        console.log("Error in fetching: ",error);
    }
  }

  // Options for the filter dropdown
  const filterOptions = [
    { value: 'all', label: 'All Events' },
    { value: 'ongoing', label: 'Ongoing Events' },
    { value: 'upcoming', label: 'Upcoming Events' }
  ];

  useEffect(() => {
    getAllEvents()
    }, [userID]);

  useEffect(() => {
    let results = events;
    
    // Apply search filter
    if (searchTerm) {
      results = results.filter(event => 
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Apply category filter
    if (filter === 'ongoing') {
      results = results.filter(event => isOngoing(event.startDate, event.endDate));
    } else if (filter === 'upcoming') {
      results = results.filter(event => isUpcoming(event.startDate));
    }
    if(myEvents){
        results = results.filter(event => event.host === userID)
        setShowEventBtn(true)
        if (filter === 'ongoing') {
            results = results.filter(event => isOngoing(event.startDate, event.endDate));
        } else if (filter === 'upcoming') {
            results = results.filter(event => isUpcoming(event.startDate));
        }
    }else{
        setShowEventBtn(false)
    }
    
    setFilteredEvents(results);
    setCurrentPage(1); // Reset to first page on filter change
  }, [searchTerm, filter, events, myEvents, showEventBtn]);

  console.log(showEventBtn)
  // Get current events for pagination
  const indexOfLastEvent = currentPage * eventsPerPage;
  const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;
  const currentEvents = filteredEvents?.slice(indexOfFirstEvent, indexOfLastEvent);
  const totalPages = Math.ceil(filteredEvents?.length / eventsPerPage);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#fcf3d7' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold mb-4 tracking-tight animate-fadeIn" style={{ color: '#111827' }}>
            Events List
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-xl" style={{ color: '#4a5a5b' }}>
            Discover our ongoing and upcoming events
          </p>
        </div>
        
        {/* Search & Filter Container */}
        <div className="mb-10 bg-white p-6 rounded-lg">
          <div className="relative flex items-center gap-4">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-all duration-300 text-gray-400">
                <Search className="h-5 w-5" />
              </div>
              <input
                type="text"
                placeholder="Search events by name, category, or location..."
                className="pl-10 pr-4 py-3.5 border-2 rounded-lg w-full transition-all duration-300 focus:ring-0 shadow-sm"
                style={{ 
                  borderColor: '#e5e7eb',
                  backgroundColor: '#f9fafb'
                }}
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>
            
            <div className="flex items-center w-56">
              <FilterDropdown 
                options={filterOptions} 
                selected={filter} 
                onChange={setFilter} 
              />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <input
              type="checkbox"
              id="my-events"
              checked={myEvents}
              onChange={(e) => setMyEvents(e.target.checked)}
              className="mr-2"
            />
            <label htmlFor="my-events" className="text-gray-700">Show My Events</label>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4" style={{ color: '#111827' }}>
            {filter === 'all' ? 'All Events' : filter === 'ongoing' ? 'Ongoing Events' : 'Upcoming Events'}
            <span className="ml-2 text-lg font-normal" style={{ color: '#4a5a5b' }}>({filteredEvents?.length || 0})</span>
          </h2>
        </div>

        {currentEvents?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentEvents.map(event => (
              <EventCard 
                key={event._id} 
                event={event}
                onViewDetails={(evt) => setSelectedEvent(evt)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-medium mb-2" style={{ color: '#111827' }}>No events found</h2>
            <p className="text-lg" style={{ color: '#4a5a5b' }}>Try changing your search or filter criteria</p>
          </div>
        )}
        
        {/* Pagination */}
        {filteredEvents?.length > eventsPerPage && (
          <div className="mt-12 flex justify-center">
            <nav className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className={`flex items-center px-4 py-2 rounded-md transition-all duration-300 ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-opacity-90'}`}
                style={{ 
                  backgroundColor: currentPage === 1 ? '#e5e7eb' : '#4a5a5b',
                  color: currentPage === 1 ? '#9ca3af' : 'white'
                }}
              >
                <ChevronLeft size={16} className="mr-1" />
                Previous
              </button>
              
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i + 1}
                  onClick={() => setCurrentPage(i + 1)}
                  className="w-7 h-7 rounded-full flex items-center justify-center font-medium transition-all duration-300 transform hover:scale-110"
                  style={{ 
                    backgroundColor: currentPage === i + 1 ? '#4a5a5b' : 'white',
                    color: currentPage === i + 1 ? 'white' : '#111827',
                    border: currentPage === i + 1 ? 'none' : '2px solid #e5e7eb'
                  }}
                >
                  {i + 1}
                </button>
              ))}
              
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className={`flex items-center px-4 py-2 rounded-md transition-all duration-300 ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-opacity-90'}`}
                style={{ 
                  backgroundColor: currentPage === totalPages ? '#e5e7eb' : '#4a5a5b',
                  color: currentPage === totalPages ? '#9ca3af' : 'white'
                }}
              >
                Next
                <ChevronRight size={16} className="ml-1" />
              </button>
            </nav>
          </div>
        )}

        {/* Event Details Modal */}
        {selectedEvent && (
          <EventDetailsModal 
            event={selectedEvent} 
            onClose={() => setSelectedEvent(null)} 
          />
        )}
      </div>
    </div>
  );
};

export default EventListPage;
