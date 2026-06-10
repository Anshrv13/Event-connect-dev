import { Box, styled, Typography } from '@mui/material'
import React from 'react'
// import PeopleIcon from '@mui/icons-material/People';

export default function EmptyChat() {
    const Component = styled(Box)`
        background: #f8f9fa;
        padding: 30px 0px;
        text-align: center;
        height: 100vh;
    `
    const Icon = styled(Box)`
        & :first-of-type{
            margin-top: 50px;
            // font-size: 250px;
            color: #919191;
        }
    `
    const Container = styled(Box)`
        padding: 0px 200px;
    `
    const Title = styled(Typography)`
        font-size: 31px;
        margin: 0 0 10px 0;
        font-family: inherit;
        font-weight: 300;
        color: #41525d;
    `
    const SubTitle = styled(Typography)`
        font-size: 25px;
        color: #667781;
        font-weight: 400;
        font-family: inherit;
    `

  return (
    <>
    <Component>
        <Container>
            <Icon>
                <img src="/public/Images/converColour.svg" alt="" />
                {/* <PeopleIcon/> */}
            </Icon>
            {/* <Title>Welcome to the Community.</Title> */}
            <SubTitle>Start a chat now.</SubTitle>
        </Container>
    </Component>
    </>
  )
}
