import { io } from "socket.io-client";
import { useContext, createContext, useState, useEffect } from "react";
import { useSelector } from "react-redux";

const baseUrl = import.meta.env.VITE_BASE_URL + "/message";
const SocketContext = createContext();

const getSocket = () => useContext(SocketContext);

const SocketProvider = ({ children }) => {
  const user = useSelector((state) => state.user.user);
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    if (user?.email) {
      const socketConnection = io.connect(baseUrl, {
        query: { email: user.email, id: user.id },
        // transports: ['websocket'],
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
      });
      setSocket(socketConnection);

      socketConnection.on('connect', () => {
        // console.log("Socket connected");
        setIsConnected(true);
      });

      socketConnection.on('disconnect', () => {
        // console.log("Socket disconnected");
        setIsConnected(false); 
      });

      return () => {
        socketConnection.disconnect();
        setSocket(null); 
        setIsConnected(false); 
      };
    }
  }, [user?.email]);

  return (
    <SocketContext.Provider value={{ socket, isConnected }}> {children} </SocketContext.Provider>
  );
};

export { SocketProvider, getSocket };
