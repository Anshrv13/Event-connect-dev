import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Header(props) {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about" },
    { label: "Contact Us", path: "/contact" },
  ];

  return (
    <header className="bg-[#111827] text-white sticky top-0 w-full z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Group Logo and Navigation Links on the Left */}
          <div className="flex items-center space-x-12">
            {/* Logo */}
            <div className="flex items-center cursor-pointer" onClick={() => window.location.href = "/"}>
              <span className="text-xl font-bold tracking-tight text-[#fcf3d7] hover:opacity-90 transition-opacity">
                {props.title || "EventConnect"}
              </span>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex space-x-8">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  className="text-gray-300 hover:text-[#fcf3d7] transition-colors duration-200 text-sm font-medium"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Desktop Auth Buttons (dark theme as originally was) */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => navigate("/login")}
              className="px-4 py-2 bg-[#343a40] text-white border border-[#343a40] rounded-lg text-sm font-medium hover:bg-[#23272b] hover:border-[#23272b] transition-all duration-200 cursor-pointer"
            >
              LogIn
            </button>
            <button
              onClick={() => navigate("/signup")}
              className="px-4 py-2 bg-[#343a40] text-white border border-[#343a40] rounded-lg text-sm font-medium hover:bg-[#23272b] hover:border-[#23272b] transition-all duration-200 cursor-pointer"
            >
              SignUp
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-gray-300 hover:text-white hover:bg-gray-800 focus:outline-none cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer/Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#111827] border-t border-gray-800 px-4 pt-2 pb-4 space-y-3">
          <nav className="flex flex-col space-y-2">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-[#fcf3d7] hover:bg-gray-800 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-2 pt-2 border-t border-gray-800">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                navigate("/login");
              }}
              className="w-full text-center px-4 py-2 bg-[#343a40] text-white border border-[#343a40] rounded-lg text-base font-medium hover:bg-[#23272b] hover:border-[#23272b] transition-colors cursor-pointer"
            >
              LogIn
            </button>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                navigate("/signup");
              }}
              className="w-full text-center px-4 py-2 bg-[#343a40] text-white border border-[#343a40] rounded-lg text-base font-medium hover:bg-[#23272b] hover:border-[#23272b] transition-colors cursor-pointer"
            >
              SignUp
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

