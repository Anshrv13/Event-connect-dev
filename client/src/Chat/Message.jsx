import { Box, styled, Typography } from '@mui/material'
import React, { useState, useEffect, useRef } from 'react'
import { useSelector } from 'react-redux';
import { DoneAll } from '@mui/icons-material';
import { getSocket } from '../SocketProvider';
import "../styles/dialog-box.css"

const Sent = styled(Box)`
    background: #dcf8c6;
    max-width: 60%;
    margin-left: auto;
    padding: 5px;
    width: fit-content;
    margin-bottom: 3px;
    display: flex;
    border-radius: 10px;
    // word-break: break-word;
`
const Received = styled(Box)`
    background: #FFFFFF;
    max-width: 60%;
    padding: 5px;
    width: fit-content;
    margin-bottom: 3px;
    display: flex;
    border-radius: 10px;
    `
const Text = styled(Typography)`
    font-size: 14px;
    word-break: break-word;
    padding: 0 25px 0 5px;
`
const Time = styled(Typography)`
    font-size: 10px;
    color: #919191;
    margin-top: auto;
    word-break: keep-all;
`
const Seen = styled(DoneAll)`
    color: #89CFF0;
    padding-left: 3px;
    margin-top: 7%;
    font-size: 16px;
`
const NotSeen = styled(DoneAll)`
    padding-left: 3px;
    color: #919191;
    margin-top: 7%;
    font-size: 16px;
`

export default function Message() {
    // delete dialog ka function babu bhaiya
    const [showDialog, setShowDialog] = useState(false);
    let pressTimer = null;

    const handleMouseDown = () => {
        pressTimer = setTimeout(() => {
            setShowDialog(true);
        }, 500);
    };

    const handleMouseUp = () => {
        clearTimeout(pressTimer);
    };

    const { friendID, user } = useSelector((state) => state.user)
    const [messages, setMessages] = useState([])
    const { socket } = getSocket()
    const messagesEndRef = useRef(null);

    const getChatHistory = () => {
        if (friendID) {
            socket.emit("get-chat-history", friendID)
        }
    }
    const markAsSeen = (userID, messageID) => {
        if (userID && messageID) {
            socket.emit("mark-as-seen", { userID, messageID })
        }
    }

    useEffect(() => {
        if (friendID) {
            getChatHistory();
        }

        socket.on('chat-history', (chats) => {
            setMessages(chats);
        });
        return () => {
            socket.off("chat-history")
        }

    }, [friendID]);  //[friendID, messages])

    useEffect(() => {
        socket.on("new-message", (newMsg) => {
            if (newMsg.receiver.includes(friendID) || newMsg.sender === friendID) {
                setMessages((prev) => {
                    return Array.isArray(prev) ? [...prev, newMsg] : [newMsg]
                })
            }
        })

        return () => {
            socket.off("new-message")
        }
    }, [socket, friendID]) //[socket, messages])

    useEffect(() => {
        if (messages.length > 0) {
            messages.forEach((msg) => {
                if (msg.receiver.includes(user.id) && !msg.seen.includes(user.id)) {
                    markAsSeen(user.id, msg._id);
                }
            })
        }
    }, [messages, user.id])

    useEffect(() => {
        socket.on('mark-seen', ({ userID, messageID }) => {
            setMessages((prev) => {
                if (Array.isArray(prev)) {
                    return prev.map((msg) =>
                        msg._id === messageID ? { ...msg, seen: [...msg.seen, userID] } : msg
                    );
                }
                return [];
            });
        });

        return () => {
            socket.off('mark-seen');
        };
    }, [friendID]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const formatTime = (timestamp) => {
        const date = new Date(timestamp);
        return date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    };

    const renderMessages = () => {
        if (Array.isArray(messages) && messages.length > 0) {
            
            const sortedMessages = [...messages].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
            return sortedMessages.map((msg, index) => (
                msg.sender === user.id ? (
                    <Sent key={index}>
                        <Text>{msg.content}</Text>
                        <Time>{formatTime(msg.createdAt)}</Time>
                        <small>{msg.seen && msg.seen.includes(friendID) ? <Seen /> : <NotSeen />}</small>
                        <div ref={messagesEndRef}></div>
                    </Sent>
                ) : (
                    <Received key={index}>
                        <Text>{msg.content}</Text>
                        <Time>{formatTime(msg.createdAt)}</Time>
                    </Received>
                )
            ));
        }
        return <span>No messages! Start Chat</span>;
    }

    return (
        <>
            <Box
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onTouchStart={handleMouseDown}
                onTouchEnd={handleMouseUp}>
                {renderMessages()}
            </Box>
            <div className='dialog'>
                {showDialog && (
                    <div className="dialog-box">
                        <button onClick={() => { setShowDialog(false); }}>
                            Delete for Me
                        </button>
                        <button onClick={() => { setShowDialog(false); }}>
                            Delete for Everyone
                        </button>
                        <button onClick={() => setShowDialog(false)}>Cancel</button>
                    </div>
                )}
            </div>
        </>
    )
}


{/* 1st way: without {} and using () in which i dont have to pass return */ }
{/* { Array.isArray(messages) && messages.length > 0 ? messages.map(( msg, index ) => (
    msg.sender == user.id ?
    (<Sent key={index}>
        <Text>{msg.content}</Text>
        <Time>{msg.createdAt}</Time>
    </Sent>) :
    (<Received key={index}>
        <Text>{msg.content}</Text>
        <Time>{msg.createdAt}</Time>
    </Received>)
    )) : 
    <span>No messages! Start Chat</span> 
} */}

{/* 2nd way: this is with {} in which you have to use return*/ }
{/* { messages && messages.map(( msg, index ) => { 
            return(
                msg.sender === user.id ?
                <Sent key={index}>
                    {console.log(msg.content)}
                    <Text>{msg.content}</Text>
                    <Time>{msg.createdAt}</Time>
                </Sent> :
                <Received key={index}>
                    <Text>{msg.content}</Text>
                    <Time>{msg.createdAt}</Time>
                </Received>
            )
        })} */}