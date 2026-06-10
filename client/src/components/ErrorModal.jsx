import React, { useEffect } from "react";

const ErrorModal = ({ errorMessage, onClose, type = "error" }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgClass = type === "success" ? "bg-green-500" : "bg-red-500";

  return (
    <div
      className={`fixed top-4 left-1/2 transform -translate-x-1/2 w-11/12 max-w-md ${bgClass} text-white py-3 px-5 rounded-xl shadow-lg z-[9999] transition-all duration-300`}
    >
      <div className="flex justify-between items-center">
        <span className="font-medium">{errorMessage}</span>
        <button
          onClick={onClose}
          className="bg-transparent text-white text-xl font-bold hover:text-gray-200 cursor-pointer ml-4"
        >
          &times;
        </button>
      </div>
    </div>
  );
};

export default ErrorModal;