import { Box, styled } from '@mui/material'
import React, { useState } from 'react'
import Footer from './Footer.jsx'
import Message from './Message.jsx'

const Wrapper = styled(Box)`
    background-color: #fcf3d7;
`
const Component = styled(Box)`
    height: 76vh;
    overflow-y: scroll;
`
const Container = styled(Box)`
    padding: 1px 80px;
`

export default function Messages() {
    const [file, setFile] = useState();
  return (
    <Wrapper>
        <Component>
            <Container>
                {/* messages will be displayed here */}
                <Message />
            </Container>
        </Component>
        <Footer file={file} setFile={setFile} />
    </Wrapper>
  )
}
