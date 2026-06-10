import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Bell,
  Menu,
  X,
  Home,
  Calendar,
  Users,
  MessageSquare,
  Settings,
  ChevronDown,
  CheckCircle,
  LogOut,
  User,
  Shield
} from "lucide-react";
import { useSelector } from "react-redux";

function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, message: "New application received", time: "5m ago", read: false },
    { id: 2, message: "Event update: Summer Festival", time: "1h ago", read: false },
    { id: 3, message: "New message from organizer", time: "3h ago", read: false },
  ]);
  
  const userProfile = useSelector((state) => state.user.user);

  const notificationRef = useRef(null);
  const profileRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const getActiveTab = () => {
    const path = location.pathname.split("/")[1].toLowerCase().replace(" ","");
    return path || "event";
  };

  const [activeTab, setActiveTab] = useState(getActiveTab());

  useEffect(() => {
    setActiveTab(getActiveTab());
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notificationRef.current && !notificationRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setIsProfileDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleNotificationClick = (e) => {
    e.stopPropagation();
    setShowNotifications(!showNotifications);
    setIsProfileDropdownOpen(false);
  };

  const handleProfileClick = (e) => {
    e.stopPropagation();
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
    setShowNotifications(false);
  };

  const handleMarkAllAsRead = (e) => {
    e.stopPropagation();
    setNotifications(
      notifications.map((notification) => ({ ...notification, read: true }))
    );
  };

  const handleReadNotification = (id) => {
    setNotifications(
      notifications.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const handleViewAllNotifications = () => {
    navigate("/notifications");
    setShowNotifications(false);
  };

  const handleGoToProfile = () => {
    navigate("/profile");
    setIsProfileDropdownOpen(false);
  };

  const handleGoToAccountSettings = () => {
    navigate("/account");
    setIsProfileDropdownOpen(false);
  };

  const handleSignOut = () => {
    navigate("/logout");
    setIsProfileDropdownOpen(false);
  };

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const menuItems = [
    { icon: Home, label: "Event", path: "/event" },
    { icon: Calendar, label: "All Events", path: "/allEvents" },
    { icon: Users, label: "Applications", path: "/applications" },
    { icon: MessageSquare, label: "Messages", path: "/messages" },
    // { icon: Settings, label: "Settings", path: "/settings" },
  ];

  return (
    <div>
      <nav className="relative bg-white shadow-lg top-0 z-30 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Navigation */}
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div onClick={() => window.location.href = "/event"} className="flex items-center cursor-pointer">
                  <span className="text-2xl font-bold text-[#111827]">
                    EventConnect
                  </span>
                </div>
              </div>
              <div className="hidden md:flex md:space-x-2">
                {menuItems.map((item) => (
                  <Link
                    key={item.label}
                    to={item.path}
                    className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeTab === item.label.replace(" ","").toLowerCase()
                        ? "text-[#111827] bg-[#fcf3d7]"
                        : "text-gray-600 hover:text-[#111827] hover:bg-gray-50"
                    }`}
                  >
                    <item.icon className="h-5 w-5 mr-2" />
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-2 ">
              {/* Notifications */}
              <div className="relative" ref={notificationRef}>
                <button
                  onClick={handleNotificationClick}
                  className="p-2 rounded-full cursor-pointer hover:bg-gray-100 transition-transform transform hover:scale-110"
                  aria-label="Notifications"
                >
                  <Bell className="h-6 w-6 text-gray-600" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 h-3 w-3 bg-red-500 rounded-full flex items-center justify-center">
                      {unreadCount > 9 ? (
                        <span className="text-[8px] text-white font-bold">9+</span>
                      ) : unreadCount > 1 ? (
                        <span className="text-[8px] text-white font-bold">
                          {unreadCount}
                        </span>
                      ) : null}
                    </span>
                  )}
                </button>
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 rounded-lg shadow-lg bg-white z-40 transition-all duration-300">
                    <div className="py-1">
                      <div className="px-4 py-3 border-b border-gray-100 flex justify-between items-center bg-[#fcf3d7]">
                        <h3 className="text-sm font-semibold text-[#111827]">
                          Notifications
                        </h3>
                        <button
                          onClick={handleMarkAllAsRead}
                          className="text-xs text-[#111827] font-medium hover:underline cursor-pointer flex items-center"
                        >
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Mark all as read
                        </button>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.length > 0 ? (
                          notifications.map((notification) => (
                            <div
                              key={notification.id}
                              className={`px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer border-b border-gray-100 last:border-b-0 ${
                                notification.read ? "opacity-60" : ""
                              }`}
                              onClick={() =>
                                handleReadNotification(notification.id)
                              }
                            >
                              <div className="flex justify-between">
                                <p className="text-sm text-gray-800">
                                  {notification.message}
                                </p>
                                {!notification.read && (
                                  <span className="h-2 w-2 bg-blue-500 rounded-full mt-1"></span>
                                )}
                              </div>
                              <p className="text-xs text-gray-500 mt-1">
                                {notification.time}
                              </p>
                            </div>
                          ))
                        ) : (
                          <div className="px-4 py-6 text-center">
                            <p className="text-sm text-gray-500">
                              No notifications
                            </p>
                          </div>
                        )}
                      </div>
                      <div className="px-4 py-2 border-t border-gray-100 text-center bg-gray-50">
                        <button
                          onClick={handleViewAllNotifications}
                          className="text-sm font-medium text-[#111827] hover:underline"
                        >
                          View all notifications
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Profile Dropdown */}
              <div className="relative cursor-pointer" ref={profileRef}>
                <button
                  onClick={handleProfileClick}
                  className="flex items-center cursor-pointer space-x-2 focus:outline-none"
                  aria-label="User menu"
                >
                  <img
                    src="https://randomuser.me/api/portraits/men/32.jpg"
                    alt="Profile"
                    className="h-8 w-8 rounded-full cursor-pointer transition-transform duration-300 hover:scale-105"
                  />
                  <div className="hidden md:flex items-center">
                    <span className="text-gray-800 font-medium">
                      {userProfile.name}
                    </span>
                    <ChevronDown className="h-4 w-4 ml-1 text-gray-500" />
                  </div>
                </button>
                {isProfileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white z-40 transition-all duration-300">
                    <div className="py-1">
                      <div className="border-b border-gray-100 bg-[#fcf3d7] px-4 py-2">
                        <p className="text-sm font-medium text-[#111827]">
                          {userProfile.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {userProfile.email}
                        </p>
                      </div>
                      <button
                        onClick={handleGoToProfile}
                        className="flex items-center cursor-pointer w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <User className="h-4 w-4 mr-2 text-gray-500" />
                        Your Profile
                      </button>
                      <button
                        onClick={handleGoToAccountSettings}
                        className="flex items-center cursor-pointer w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <Shield className="h-4 w-4 mr-2 text-gray-500" />
                        Account Settings
                      </button>
                      <div className="border-t border-gray-100 mt-1"></div>
                      <button
                        onClick={handleSignOut}
                        className="flex items-center cursor-pointer w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50 transition-colors"
                      >
                        <LogOut className="h-4 w-4 mr-2 text-red-500" />
                        Sign out
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 focus:outline-none hover:bg-gray-100 cursor-pointer"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full bg-white shadow-lg w-full border-t border-gray-200 z-20 transition-all duration-300">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center px-3 py-2 rounded-md text-sm font-medium ${
                    activeTab === item.label.replace(" ","").toLowerCase()
                      ? "text-[#111827] bg-[#fcf3d7]"
                      : "text-gray-600 hover:text-[#111827] hover:bg-gray-50"
                  } transition-colors duration-300`}
                >
                  <item.icon className="h-5 w-5 mr-3" />
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}

export default Navigation;