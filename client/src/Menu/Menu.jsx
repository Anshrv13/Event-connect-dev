import React from 'react'
import Header from './Header.jsx'
import { Box } from '@mui/material'
import Search from './Search.jsx'
import Conversations from '../Chat/Conversations.jsx'

export default function Menu() {
  return (
    <Box>
        <Header/>
        <Search/>
        <Conversations />
    </Box>
  )
}
