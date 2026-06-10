import { Link } from "react-router-dom";

const AdminSidebar = ({ isOpen, onClose }) => {
  const handleLinkClick = () => {
    if (onClose) onClose();
  };

  return (
    <div
      className={`
        fixed top-0 left-0 h-screen w-64
        bg-[#4a5a5b] text-[#fcf3d7] p-5 flex flex-col
        shadow-[5px_0px_15px_rgba(0,0,0,0.2)]
        transition-transform duration-300 ease-in-out
        overflow-y-auto z-50
        ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}
    >
      <h2 className="text-2xl font-bold text-center uppercase tracking-[2px] mb-5 text-[#fcf3d7]">
        Admin Panel
      </h2>
      <ul className="list-none p-0 flex flex-col space-y-4">
        <li className="text-[#fcf3d7]">
          <Link
            to="/admin"
            onClick={handleLinkClick}
            className="
              flex items-center justify-center text-base p-3 rounded-[10px] text-[#fcf3d7]
              bg-[rgba(255,255,255,0.1)] shadow-[0_3px_10px_rgba(0,0,0,0.1)]
              transition-all duration-300 hover:bg-[#fcf3d7] hover:scale-105 
              hover:shadow-[0px_5px_15px_rgba(173,174,174,0.4)]
              hover:text-[#2c3e50] hover:font-bold
            "
          >
            Dashboard
          </Link>
        </li>
        <li className="text-[#fcf3d7]">
          <Link
            to="/admin/users"
            onClick={handleLinkClick}
            className="
              flex items-center justify-center text-base p-3 rounded-[10px] text-[#fcf3d7]
              bg-[rgba(255,255,255,0.1)] shadow-[0_3px_10px_rgba(0,0,0,0.1)]
              transition-all duration-300 hover:bg-[#fcf3d7] hover:scale-105 
              hover:shadow-[0px_5px_15px_rgba(173,174,174,0.4)]
              hover:text-[#2c3e50] hover:font-bold
            "
          >
            Users
          </Link>
        </li>
        <li className="text-[#fcf3d7]">
          <Link
            to="/admin/events"
            onClick={handleLinkClick}
            className="
              flex items-center justify-center text-base p-3 rounded-[10px] text-[#fcf3d7]
              bg-[rgba(255,255,255,0.1)] shadow-[0_3px_10px_rgba(0,0,0,0.1)]
              transition-all duration-300 hover:bg-[#fcf3d7] hover:scale-105 
              hover:shadow-[0px_5px_15px_rgba(173,174,174,0.4)]
              hover:text-[#2c3e50] hover:font-bold
            "
          >
            Events
          </Link>
        </li>
        <li className="text-[#fcf3d7]">
          <Link
            to="/admin/employees"
            onClick={handleLinkClick}
            className="
              flex items-center justify-center text-base p-3 rounded-[10px] text-[#fcf3d7]
              bg-[rgba(255,255,255,0.1)] shadow-[0_3px_10px_rgba(0,0,0,0.1)]
              transition-all duration-300 hover:bg-[#fcf3d7] hover:scale-105 
              hover:shadow-[0px_5px_15px_rgba(173,174,174,0.4)]
              hover:text-[#2c3e50] hover:font-bold
            "
          >
            Employees
          </Link>
        </li>
        <li className="text-[#fcf3d7]">
          <Link
            to="/admin/feedback"
            onClick={handleLinkClick}
            className="
              flex items-center justify-center text-base p-3 rounded-[10px] text-[#fcf3d7]
              bg-[rgba(255,255,255,0.1)] shadow-[0_3px_10px_rgba(0,0,0,0.1)]
              transition-all duration-300 hover:bg-[#fcf3d7] hover:scale-105 
              hover:shadow-[0px_5px_15px_rgba(173,174,174,0.4)]
              hover:text-[#2c3e50] hover:font-bold
            "
          >
            Feedback
          </Link>
        </li>
        <li className="text-[#fcf3d7]">
          <Link
            to="/admin/contacts"
            onClick={handleLinkClick}
            className="
              flex items-center justify-center text-base p-3 rounded-[10px] text-[#fcf3d7]
              bg-[rgba(255,255,255,0.1)] shadow-[0_3px_10px_rgba(0,0,0,0.1)]
              transition-all duration-300 hover:bg-[#fcf3d7] hover:scale-105 
              hover:shadow-[0px_5px_15px_rgba(173,174,174,0.4)]
              hover:text-[#2c3e50] hover:font-bold
            "
          >
            Contacts
          </Link>
        </li>
        <li className="text-[#fcf3d7]">
          <Link
            to="/admin/hired-employees"
            onClick={handleLinkClick}
            className="
              flex items-center justify-center text-base p-3 rounded-[10px] text-[#fcf3d7]
              bg-[rgba(255,255,255,0.1)] shadow-[0_3px_10px_rgba(0,0,0,0.1)]
              transition-all duration-300 hover:bg-[#fcf3d7] hover:scale-105 
              hover:shadow-[0px_5px_15px_rgba(173,174,174,0.4)]
              hover:text-[#2c3e50] hover:font-bold
            "
          >
            Hired Employees
          </Link>
        </li>
        <li className="text-[#fcf3d7]">
          <Link
            to="/admin/AiSearch"
            onClick={handleLinkClick}
            className="
              flex items-center justify-center text-base p-3 rounded-[10px] text-[#fcf3d7]
              bg-[rgba(255,255,255,0.1)] shadow-[0_3px_10px_rgba(0,0,0,0.1)]
              transition-all duration-300 hover:bg-[#fcf3d7] hover:scale-105 
              hover:shadow-[0px_5px_15px_rgba(173,174,174,0.4)]
              hover:text-[#2c3e50] hover:font-bold
            "
          >
            AI Search
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default AdminSidebar;
