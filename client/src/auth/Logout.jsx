import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logOutUser } from '../features/user/userSlice.jsx';

function Logout() {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  const navigate = useNavigate();
  const dispatch = useDispatch()

  useEffect(() => {
    const logoutUser = async () => {
      try {
        const response = await fetch(`${baseUrl}/logout`, {
          method: 'GET',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        dispatch(logOutUser())
        if (response.ok) {
          navigate('/login');
        } else {
          console.error('Logout failed');
        }
      } catch (error) {
        console.error('Error logging out:', error);
      }
    };

    logoutUser();
  }, [baseUrl, navigate]);

  return <div>Logging out...</div>;
}

export default Logout;
