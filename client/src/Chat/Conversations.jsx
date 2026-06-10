import { Box, Divider, styled } from '@mui/material'
import React from 'react'
import Conver from './Conver.jsx'

const Component = styled(Box)`
    height: 81vh;
    overflow: overlay;
`
const StyledDivider = styled(Divider)`
        margin: 15px 0 0 70px;
        background-color: #e9edef;
        opacity: .6;
    `

export default function Conversations() {
  return (
    <Component>
        <Conver />
        {/* <StyledDivider /> */}
    </Component>
  )
}
