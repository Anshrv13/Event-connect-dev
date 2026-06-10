import { Outlet, Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth.jsx";
import { Loader } from "../components/Loader.jsx";

function ProtectedRoute({ allowedRoles = [], notAllowedRoles = [] }) {
    const { userInfo, loading } = useAuth()
    
    if (loading) return <div><Loader /></div>
    if (!userInfo) return <Navigate to='/login' />
    if (allowedRoles.length > 0 && !allowedRoles.includes(userInfo.role) ) {
        return <Navigate to='/not-authorized' />;
    }
    if (notAllowedRoles.length > 0 && notAllowedRoles.includes(userInfo.role) ) {
        return <Navigate to='/not-authorized' />;
    }

    return <Outlet />
}

export default ProtectedRoute