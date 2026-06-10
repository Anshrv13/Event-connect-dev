import React, { useEffect, useState } from 'react'
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { Box, Divider, styled, Typography } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { setFriendID } from '../features/user/userSlice';
import { setFriendDetails } from '../features/user/friendDetailSlice';
import { getSocket } from '../SocketProvider';

export default function Conver() {
    const baseUrl = import.meta.env.VITE_BASE_URL
    const curUser = useSelector((state) => state.user.user.id)
    const activeFriendID = useSelector((state) => state.user.friendID)
    const [friends, setFriends] = useState([])
    const dispatch = useDispatch()
    const [messagePending, setMessagePending] = useState([])
    const {socket} = getSocket()

    const Component = styled(Box)`
        display: flex;
        height: 55px;
        padding: 13px 0;
        cursor: pointer;
        &:hover {
            background-color: #f0f2f5;
        }
    `
    const Profile = styled(AccountCircleIcon)`
        font-size: 40px;
    `
    const Dp = styled(Box)`
        padding: 0px 16px;
    `
    const Name = styled(Typography)`
        margin-top: 6px;
    `
    const StyledDivider = styled(Divider)`
        margin: 10px 0 0 70px;
        background-color: #e9edef;
        opacity: .6;
    `

    const getUser = async ()=> {
        try{
            const response = await fetch(`${baseUrl}/message/messages/getFriends`,{
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({curUser})
            })

            if(!response.ok){
                const error = await response.json()
                return console.log("Error: ",error)
            }
            const data = await response.json()
            setFriends(data.getFriends)
        }catch(error){
            console.log("Error: ",error);
        }
    }

    const getUnread = async () => {
        try {
            const response = await fetch(`${baseUrl}/message/messages/unread`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ curUser })
            })
            if (response.ok) {
                const data = await response.json()
                setMessagePending(data.unread || [])
            }
        } catch (error) {
            console.log("Error fetching unread messages: ", error)
        }
    }
    
    const handleNewFriend = (newFrnd) => {
        setFriends((prev) => {
            if (prev.some(f => f._id === newFrnd._id)) return prev;
            return [...prev, newFrnd];
        })
    }

    const handlePendingMessages = (msg) => {
        setMessagePending((prev) => {
            if (Array.isArray(prev)) {
                if (prev.some(m => m._id === msg._id)) return prev;
                return [...prev, msg]
            }
            return [msg]
        })
    }
    const handleUpdatePendingMessages = (pending) => {
        if(Array.isArray(pending)){
            setMessagePending((prev) => {
                if(Array.isArray(prev)){
                    const updateMessage = prev.filter((msg) =>{
                        return !pending.some((pendingMsg) => msg._id === pendingMsg._id)
                    })
                    return updateMessage
                }
                return prev
            })
        }else{
            setMessagePending((prev) => {
                if(Array.isArray(prev)){
                    const updateMessage = prev.filter((msg) =>{
                        return msg._id === pending._id
                    })
                    return updateMessage
                }
                return prev
            })
        }
    }
        
    useEffect(() => {
        if (curUser) {
            getUser();
            getUnread();
        }
    }, [curUser]);

    useEffect(() => {
        if(socket){
            socket.on("newFriend", handleNewFriend)
            socket.on("message-pending", handlePendingMessages)
            socket.on("update-pending-count", handleUpdatePendingMessages)
            
            socket.on("new-message", (newMsg) => {
                // If it is from another user and not currently active chat, add to pending
                if (newMsg.sender !== activeFriendID && newMsg.sender !== curUser) {
                    setMessagePending((prev) => {
                        if (Array.isArray(prev)) {
                            if (prev.some(m => m._id === newMsg._id)) return prev;
                            return [...prev, newMsg];
                        }
                        return [newMsg];
                    });
                }
                
                // Move the contact to the top of the friends list
                const chatContactID = newMsg.sender === curUser ? newMsg.receiver : newMsg.sender;
                setFriends((prevFriends) => {
                    const friendIndex = prevFriends.findIndex(f => f._id === chatContactID);
                    if (friendIndex !== -1) {
                        const updated = [...prevFriends];
                        const [targetFriend] = updated.splice(friendIndex, 1);
                        return [targetFriend, ...updated];
                    }
                    return prevFriends;
                });
            });
        }
        return () =>{
            if (socket) {
                socket.off('newFriend', handleNewFriend);
                socket.off("message-pending", handlePendingMessages)
                socket.off("update-pending-count", handleUpdatePendingMessages)
                socket.off("new-message")
            }
        }
    }, [socket, curUser, activeFriendID])

    const getPendingMessageCount = (friendID) => {
        if(Array.isArray(messagePending)){
            const count = messagePending.filter((msg) => msg.sender === friendID)
            return count.length
        }
        return 0;
    };

    const handleClick = (friendDetail, friendID) => {
        dispatch(setFriendID(friendID))
        dispatch(setFriendDetails(friendDetail))
        // Clear pending messages for this friend locally
        setMessagePending((prev) => {
            if (Array.isArray(prev)) {
                return prev.filter(msg => msg.sender !== friendID);
            }
            return [];
        });
    }

    // Sort friends: active chat is not strictly sorted first, but friends with pending messages are always sorted to the top
    const sortedFriends = [...friends].sort((a, b) => {
        const countA = getPendingMessageCount(a._id);
        const countB = getPendingMessageCount(b._id);
        if (countA > 0 && countB === 0) return -1;
        if (countB > 0 && countA === 0) return 1;
        return 0;
    });

  return (
    <>
        {sortedFriends && sortedFriends.length > 0 ? (
                sortedFriends.map((friend) => {
                    const pendingCount = getPendingMessageCount(friend._id);
                    const isSelected = activeFriendID === friend._id;
                    return (
                        <div key={friend._id} style={{ backgroundColor: isSelected ? '#ebebeb' : 'transparent' }}>
                            <Component onClick={() => handleClick(friend, friend._id)} >
                                <Dp>
                                    <Profile style={{ color: pendingCount > 0 ? '#25D366' : '#919191' }} />
                                </Dp>
                                <Box style={{ flexGrow: 1, paddingRight: '16px' }}>
                                    <Box style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Name style={{ fontWeight: pendingCount > 0 ? 'bold' : 'normal', color: '#111827' }}>
                                            {friend.name}
                                        </Name>
                                        {pendingCount > 0 && (
                                            <span style={{
                                                backgroundColor: '#25D366',
                                                color: 'white',
                                                borderRadius: '50%',
                                                padding: '2px 6px',
                                                fontSize: '10px',
                                                fontWeight: 'bold',
                                                minWidth: '14px',
                                                textAlign: 'center'
                                            }}>
                                                {pendingCount}
                                            </span>
                                        )}
                                    </Box>
                                    {pendingCount > 0 ? (
                                        <Typography style={{ fontSize: '11px', color: '#25D366', fontWeight: 'bold' }}>
                                            📩 New message came!
                                        </Typography>
                                    ) : (
                                        <Typography style={{ fontSize: '11px', color: '#667781' }}>
                                            {friend.role}
                                        </Typography>
                                    )}
                                </Box>
                            </Component>
                            <StyledDivider />
                        </div>
                    );
                })
            ) : (
                <Box>
                    <center style={{ padding: '20px 0' }}>
                        <Typography>No friends found</Typography>
                    </center>
                </Box>
        )}
    </>
  )
}
