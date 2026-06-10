import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./auth/Register.jsx";
import Logout from "./auth/logout.jsx";
import ProtectedRoute from "./auth/ProtectedRoute.jsx";
import Navigation from "./components/EventNavbar.jsx";
import { UserNavbar } from "./components/UserNavbar.jsx";
import Footer from "./components/Footer.jsx";
import EventManagerDashboard from "./pages/EventManagerDashboard.jsx";
import UserHome from "./pages/UserHome.jsx";
import Chat from "./pages/Chat.jsx";
import IndexPage from "./pages/index.jsx";
import { useSelector } from "react-redux";
import Messages from "./pages/Messages.jsx";
import { SocketProvider } from "./SocketProvider.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import EventListPage from "./pages/EventList.jsx";
import EventApplicationPage from "./pages/EventApplicationsPage.jsx";
import UserEvents from "./pages/UserEvents.jsx";
import UserAppStatus from "./pages/UserAppStatus.jsx";
import AdminAISearch from "./pages/AdminAISearch.jsx";
import AdminLayout from "./components/AdminLayout.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import AdminEvents from "./pages/AdminEvents.jsx";
import AdminUsers from "./pages/AdminUsers.jsx";
import AdminEmployees from "./pages/AdminEmployees.jsx";
import AdminFeedback from "./pages/AdminFeedback.jsx";
import AdminContacts from "./pages/AdminContacts.jsx";
import AdminHiredEmployees from "./pages/AdminHiredEmployees.jsx";

function App() {
  const userRole = useSelector((state) => state.user.user.role)

  return (
    <Router>
      {userRole === "event manager" && <Navigation />} {/* Event Manager Navbar*/}
      {!["event manager", "admin"].includes(userRole) && userRole && <UserNavbar />} {/* User Navbar*/}

      <Routes>

        <Route path="/" element={<IndexPage />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />

        <Route path="/login" element={<Register initialFormState="login" />} />
        <Route path="/signup" element={<Register initialFormState="signup" />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="*" element={<h1>Page not found</h1>} />  {/* element={<Navigate to="/" />} */}
        
        <Route element={<ProtectedRoute allowedRoles={['event manager']} />} > {/* Event Manager Route */}
          <Route path="/event" element={<EventManagerDashboard />} />
          <Route path="/allEvents" element={<EventListPage />} />
          <Route path="/applications" element={<EventApplicationPage />} />
        </Route>

        <Route element={<ProtectedRoute notAllowedRoles={['event manager', 'admin']} />} >  {/* User Route */}
          <Route path="/home" element={<UserHome />} />
          <Route path="/userevents" element={<UserEvents />} />
          <Route path="/applicationStatus" element={<UserAppStatus />} />
        </Route>
        
        <Route element={ <SocketProvider>
          <ProtectedRoute notAllowedRoles={['admin']} /> </SocketProvider> } > {/* Event Manager AND User Route */}
          <Route path="/messages" element={<Messages />} />
          <Route path="/chat" element={<Chat />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['admin']} />} > {/* Admin Route */}
          <Route path="/admin" element={<AdminLayout />} >
            <Route index element={<AdminDashboard />} />
            <Route path="/admin/events" element={<AdminEvents />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/employees" element={<AdminEmployees />} />
            <Route path="/admin/feedback" element={<AdminFeedback />} />
            <Route path="/admin/contacts" element={<AdminContacts />} />
            <Route path="/admin/hired-employees" element={<AdminHiredEmployees />} />
            <Route path="/admin/AiSearch" element={<AdminAISearch />} />
          </Route>
          
        </Route>

      </Routes>
      { userRole !== "admin" && <Footer />}
    </Router>
  );
}

export default App;
