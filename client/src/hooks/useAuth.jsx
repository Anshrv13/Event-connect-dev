import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setUser, setAuthError } from "../features/user/userSlice.jsx";
import checkAuth from "../auth/CheckAuth.jsx";

function useAuth() {
  const dispatch = useDispatch();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userInfo, setUserInfo] = useState(null);


  useEffect(() => {
    const verifyUser = async () => {
      try {
        const user = await checkAuth();
        dispatch(setUser(user));
        setUserInfo(user)
        setIsAuthenticated(true);
      } catch (error) {
        dispatch(setAuthError(error.message));
        setIsAuthenticated(false);
        setUserInfo(null);
      } finally {
        setLoading(false);
      }
    };
    verifyUser();
  }, [dispatch]);

  return { isAuthenticated, userInfo, loading };
}

export default useAuth;
