import React, { useState } from "react";
import Sidebar from "../pages/AdminSiderbar.jsx";
import { Outlet } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex flex-col md:flex-row">
      {/* Mobile Top Header */}
      <div className="md:hidden flex items-center justify-between bg-[#4a5a5b] text-[#fcf3d7] p-4 sticky top-0 z-30 shadow-md">
        <span className="text-xl font-bold uppercase tracking-[1px]">Admin Panel</span>
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 rounded-md hover:bg-[rgba(255,255,255,0.1)] focus:outline-none cursor-pointer"
        >
          {isSidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Backdrop for mobile sidebar */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar - responsive drawers */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 md:ml-64 p-4 md:p-8 flex flex-col justify-center items-center w-full min-h-[calc(100vh-4rem)] md:min-h-screen overflow-x-hidden">
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;

