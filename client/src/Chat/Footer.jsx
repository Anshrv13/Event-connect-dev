import React, { useEffect, useState } from 'react'
import { EmojiEmotionsOutlined, AttachFile, Mic, Send } from '@mui/icons-material';
import { Box, InputBase, styled } from '@mui/material';
import { useSelector } from 'react-redux'
import { getSocket } from '../SocketProvider.jsx'

const Container = styled(Box)`
    height: 55px;
    background: #ededed;
    display: flex;
    width: 100%;
    align-items: center;
    padding: 0 15px;
    & > *{
        margin: 5px;
        color: #919191;
    }
`
const Search = styled(Box)`
    background-color: #ffffff;
    border-radius: 18px;
    width: calc(94% - 100px);
    position: relative;
`
const InputField = styled(InputBase)`
    width: 93%;
    padding: 20px;
    height: 20px;
    padding-left: 25px;
    font-size: 14px;
`
const ClipIcon = styled(AttachFile)`
    transform: rotate(40deg);
    cursor: pointer;
`
const SendIcon = styled(Send)`
    cursor: pointer;
`
const Icon = styled(Box)`
    // position: absolute;
    // padding: 6px 570px;
    cursor: pointer;
    // padding-top: 5px;
`

export default function Footer({file, setFile}) {
    const [message, setMessage] = useState("")
    const { socket } = getSocket()
    const friendID = useSelector((state) => state.friend.friendDetails._id)
    const onFileChange = (e)=>{
        setFile(e.target.files[0]);
    }

    const handleMsgSubmit = async () => {
        try{
            if(socket.connected){
                if(message.trim() || file ){
                    const media = file || null
                    socket.emit("send-message",{
                        content: message, 
                        receiverID: friendID,
                        media: media || null 
                    })
                    setMessage("")
                    setFile(null);
                }
            }else{
                console.log("socket not connected")
            }
        }catch(error){
                console.log("Error while emitting: ", error.message)
        }
    }

    useEffect(() => {
        socket.on('connect', () => {
            console.log('Socket connected');
        });
    
        socket.on('disconnect', () => {
            console.log('Socket disconnected');
        });
    
        socket.on('message-error', (error) => {
            console.log('Error in socket:', error);
        });
    
        return () => {
            socket.off('connect');
            socket.off('disconnect');
            socket.off('message-error');
        };
    }, [socket]);
    
    

  return (
    <Container>
        <EmojiEmotionsOutlined />
        <label htmlFor="fileInput">
            <ClipIcon />
        </label>
        <input type="file" style={{ display: 'none' }} id='fileInput' onChange={ (e)=>onFileChange(e) } />
        <Search>
            <InputField placeholder='Type a Message' value={message} onChange={(e) => setMessage(e.target.value)} 
            onKeyDown={(e) => {
                if(e.key === 'Enter'){
                    e.preventDefault()
                    handleMsgSubmit()
                }
            }} />
        </Search>
        <Icon>
            <SendIcon onClick={handleMsgSubmit} />
        </Icon>
        <Mic />
    </Container>
  )
}
