import { Box } from '@mui/material'
import React from 'react'
import ChatHeader from './ChatHeader'
import Messages from './Messages.jsx'

export default function ChatBox() {
  return (
    <Box style = {{ height: '75%' }}>
      <ChatHeader />
      <Messages />
    </Box>
  )
}
