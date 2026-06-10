import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { getSocket } from '../SocketProvider';

function Chat() {
  const socket = getSocket();
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const user = useSelector((state) => state.user.user);
  const toEmail = user.email;

  useEffect(() => {
    if (socket && user.email && location.pathname === "/chat") {
      socket.on('welcome', (data) => {
        console.log('Received from server:', data);
      });

      socket.on("send-message", (newMsg) => {
        setChat(prevChat => [...prevChat, newMsg]);
      });

      socket.on("disconnect", () => {
        console.log("User disconnected");
      });

      return () => {
        socket.off("send-message");
      };
    }
  }, [socket, user.email]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && socket) {
      socket.emit('send-message', { message, socketID: socket.id });
      setMessage('');
    }
  };

  return (
    <div>
      <h2>Hello {user.name}, How Are You?</h2>
      <form onSubmit={handleSubmit}>
        <label>Text:</label>
        <input
          type="text"
          name="chat"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <br />
        <button type="submit">Send</button>
      </form>

      <div>
        {chat.map((msg, index) => (
          <p key={index}>
            {msg.message} FROM: {msg.socketID} - email: {msg.Email} TO: {toEmail}
          </p>
        ))}
      </div>
    </div>
  );
}

export default Chat;
