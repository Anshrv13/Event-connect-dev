import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaLock, FaUser, FaPhone } from "react-icons/fa";
import ErrorModal from "../components/ErrorModal.jsx"
import { useNavigate } from "react-router-dom";
import { useDispatch } from 'react-redux'
import { setUser } from '../features/user/userSlice.jsx'

export default function AuthForm() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [initialFormState, setInitialFormState] = useState("login");
  const [showPassword, setShowPassword] = useState({});
  
  const [error, setError] = useState("");
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [success, setSuccess] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
  
  const [signupData, setSignupData] = useState({
    fullName: "",
    email: "",
    phno: "",
    password: "",
    confirmPassword: "",
    role: "",
  });
  
  const baseUrl = import.meta.env.VITE_BASE_URL // || "http://localhost:3000/api/auth"

  const toggleForm = () => setInitialFormState(initialFormState === "login" ? "signup" : "login");

  const togglePassword = (field) => {
    setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSignupChange = (e) => {
    const { name, value } = e.target;
    setSignupData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch(`${baseUrl}/login`,{
        method: 'POST',
        headers:{
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(loginData),
        credentials: 'include',
      })

      if (!response.ok) {
        let errorMessage = "An error occurred. Please try again.";
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (e) {
          errorMessage = `Server returned status ${response.status}.`;
        }
        setError(errorMessage);
        setShowErrorModal(true);
        return;
      }
      
      const data = await response.json();
      setSuccess("Login successful! Redirecting...");
      setShowSuccessModal(true);
      
      setTimeout(() => {
        if(data.role === "event manager") return navigate("/event")
        if(data.role === "admin") return navigate("/admin")
        return navigate("/home")
      }, 1500);
    } catch (error) {
      console.error('Network Error:', error);
      setError("Network error occurred. Please try again.");
      setShowErrorModal(true);
    }
  }

  const handleSignupSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch(`${baseUrl}/signup`,{
        method: 'POST',
        headers:{
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(signupData),
        credentials: 'include',
      })

      if (!response.ok) {
        let errorMessage = "Registration failed. Please try again.";
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (e) {
          errorMessage = `Server returned status ${response.status}.`;
        }
        setError(errorMessage);
        setShowErrorModal(true);
        return;
      }
      
      const data = await response.json(); 
      console.log("Success: ", data);
      dispatch(setUser(data))
      setSuccess("Registration successful! Redirecting...");
      setShowSuccessModal(true);

      setTimeout(() => {
        if(data.role === "event manager") return navigate("/event")
        if(data.role === "admin") return navigate("/admin")
        return navigate("/home")
      }, 1500);

    } catch (error) {
      console.error('Network Error:', error);
      setError("Network error occurred. Please try again.");
      setShowErrorModal(true);
    }
  }

  const closeErrorModal = () => {
    setShowErrorModal(false);
    setError("");
  };

  const closeSuccessModal = () => {
    setShowSuccessModal(false);
    setSuccess("");
  };

  useEffect(() => {
    if (window.location.pathname === "/signup") {
      setInitialFormState("signup");
    } else if (window.location.pathname === "/login") {
      setInitialFormState("login");
    }
  }, [window.location.pathname]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#fcf3d7] p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white shadow-xl rounded-2xl w-full max-w-md p-6"
      >

        {showErrorModal && <ErrorModal errorMessage={error} onClose={closeErrorModal} type="error" />}
        {showSuccessModal && <ErrorModal errorMessage={success} onClose={closeSuccessModal} type="success" />}

        {/* Tabs */}
        <div className="flex justify-between bg-gray-200 rounded-xl p-1 mb-6">
          <button
            onClick={toggleForm}
            className={`w-1/2 py-3 text-center rounded-xl transition-all duration-300 font-medium text-lg ${
              initialFormState === "login" ? "bg-[#111827] text-white" : "text-gray-600"
            }`}
          >
            Login
          </button>
          <button
            onClick={toggleForm}
            className={`w-1/2 py-3 text-center rounded-xl transition-all duration-300 font-medium text-lg ${
              initialFormState === "signup" ? "bg-[#111827] text-white" : "text-gray-600"
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Forms */}
        {initialFormState === "login" ? (
          <motion.form
            key="login"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
            onSubmit={handleLoginSubmit}
            >
            <div>
              <label className="block text-gray-700">Email</label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className="w-full pl-10 p-3 border rounded-xl focus:ring-2 focus:ring-[#111827]"
                  value={loginData.email}
                  onChange={handleLoginChange}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700">Password</label>
              <div className="relative">
                <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type={showPassword.login ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  minLength="8"
                  maxLength="20"
                  className="w-full pl-10 p-3 border rounded-xl focus:ring-2 focus:ring-[#111827]"
                  value={loginData.password}
                  onChange={handleLoginChange}
                  required
                />
                <span
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
                  onClick={() => togglePassword("login")}
                >
                  {showPassword.login ? "🙈" : "👁️"}
                </span>
              </div>
            </div>

            <button className="w-full bg-[#111827] text-white py-3 rounded-xl font-semibold hover:bg-opacity-90">
              Login
            </button>
          </motion.form>
        ) : (
          <motion.form
            key="signup"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
            onSubmit={handleSignupSubmit}
          >
            <div>
              <label className="block text-gray-700">Full Name</label>
              <div className="relative">
                <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  className="w-full pl-10 p-3 border rounded-xl focus:ring-2 focus:ring-[#111827]"
                  value={signupData.fullName}
                  onChange={handleSignupChange}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700">Email</label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className="w-full pl-10 p-3 border rounded-xl focus:ring-2 focus:ring-[#111827]"
                  value={signupData.email}
                  onChange={handleSignupChange}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700">Phone Number</label>
              <div className="relative">
                <FaPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type="tel"
                  name="phno"
                  minLength="10" 
                  maxLength="10" 
                  placeholder="Enter your phone number"
                  className="w-full pl-10 p-3 border rounded-xl focus:ring-2 focus:ring-[#111827]"
                  value={signupData.phno}
                  onChange={handleSignupChange}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700">Password</label>
              <div className="relative">
                <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type={showPassword.signup ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  minLength="8"
                  maxLength="20"
                  className="w-full pl-10 p-3 border rounded-xl focus:ring-2 focus:ring-[#111827]"
                  value={signupData.password}
                  onChange={handleSignupChange}
                  required
                />
                <span
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
                  onClick={() => togglePassword("signup")}
                >
                  {showPassword.signup ? "🙈" : "👁️"}
                </span>
              </div>
            </div>

            <div>
              <label className="block text-gray-700">Confirm Password</label>
              <div className="relative">
                <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type={showPassword.confirmSignup ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  minLength="8"
                  maxLength="20"
                  className="w-full pl-10 p-3 border rounded-xl focus:ring-2 focus:ring-[#111827]"
                  value={signupData.confirmPassword}
                  onChange={handleSignupChange}
                  required
                />
                <span
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
                  onClick={() => togglePassword("confirmSignup")}
                >
                  {showPassword.confirmSignup ? "🙈" : "👁️"}
                </span>
              </div>
            </div>

            <div>
              <label className="block text-gray-700">Role</label>
              <div className="relative">
                <select
                  name="role"
                  className="w-full pl-3 p-3 border rounded-xl focus:ring-2 focus:ring-[#111827]"
                  value={signupData.role}
                  onChange={handleSignupChange}
                  required
                >
                  <option value="" disabled>Select your role</option>
                  <option value="event manager">Event manager</option>
                  <option value="event co-ordinator">Event co-ordinator</option>
                  <option value="production head">Production head</option>
                  <option value="production volunteers">Production volunteers</option>
                  <option value="logistics head">Logistics head</option>
                  <option value="logistics volunteer">Logistics volunteer</option>
                  <option value="Shadow">Shadow</option>
                  <option value="fnb co-ordinater">Fnb co-ordinater</option>
                  <option value="rSVP">RSVP</option>
                  <option value="hospitality">Hospitality</option>
                </select>
              </div>
            </div>

            <button className="w-full bg-[#111827] text-white py-3 rounded-xl font-semibold hover:bg-opacity-90">
              Sign Up
            </button>
          </motion.form>
        )}
      </motion.div>
    </div>
  );
}