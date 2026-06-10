import React from 'react'
import { AppBar, Box, Toolbar, styled, Dialog } from '@mui/material'
import Menu from '../Menu/Menu.jsx'
import EmptyChat from '../Chat/EmptyChat.jsx'
import ChatBox from '../Chat/ChatBox.jsx'
import { useSelector } from 'react-redux'

const Header = styled(AppBar)`
    height: 125px;
    background-color: #111827;
`
const Component = styled(Box)`
    display: flex;
`
const LeftComponent = styled(Box)`
    min-width: 450px;
`
const RightComponent = styled(Box)`
    width: 75%;
    min-width: 300px;
    height: 100%;
    border-left: 1px solid rgba(0, 0, 0, 0.14);
`

const dialogStyle = {
    height: '95%',
    width: '100%',
    margin: '20px',
    borderRadius: 0,
    maxWidth: '100%',
    maxHeight: '100%',
    boxShadow: 'none',
    overflow: 'hidden'
}

const Container = styled(Box)`
    height: 100vh;
    background-color: #fcf3d7;
`

export default function Messages() {
    const isUserSelected = useSelector((state) => state.user.friendID)
  return (
    <>
        <Container>
            <Header>
                <Toolbar>
                    <Dialog open={true} PaperProps={{sx: dialogStyle}} hideBackdrop={true} maxWidth={'md'}>
                        <Component>
                            <LeftComponent>
                                <Menu/>
                            </LeftComponent>
                            <RightComponent>
                                {!isUserSelected && <EmptyChat/>}
                                <ChatBox />
                            </RightComponent>
                        </Component>
                    </Dialog>
                </Toolbar>
            </Header>
        </Container>
    </>
  )
}
