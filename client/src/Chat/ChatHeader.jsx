import { Box, styled, Typography } from '@mui/material'
import React from 'react'
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { MoreVert } from '@mui/icons-material';
import { useSelector } from 'react-redux'
import { getSocket } from '../SocketProvider';

export default function ChatHeader() {
    const Header = styled(Box)`
        height: 50px;
        background-color: #ededed;
        padding: 8px 16px;
        display: flex;
        align-items: center;
    `
    const Name = styled(Typography)`
        margin-left: 12px !important;
    `
    const Status = styled(Typography)`
        margin-left: 12px !important;
        font-size: 12px;
        color: rgba(0, 0, 0, 0.6);
    `
    const RightComponent = styled(Box)`
        margin-left: auto;
        font-size: 24px;
    `
    const Iconp = styled(AccountCircleIcon)`
        font-size: 40px;
    `
    const { name } = useSelector((state) => state.friend.friendDetails)
    const {isConnected} = getSocket()
    // console.log(isConnected)
  return (
    <Header>
        <Iconp />
        <Box>
            <Name>{ name }</Name>
            <Status>{isConnected ? "Online" : "Offline"}</Status>
        </Box>
        <RightComponent>
            <MoreVert />
        </RightComponent>
    </Header>
  )
}
