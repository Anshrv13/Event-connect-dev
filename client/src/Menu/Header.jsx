import React from 'react';
import { Box, styled, Typography, IconButton } from '@mui/material';
import { ArrowBack, Chat } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import HeaderMenu from './HeaderMenu.jsx';

const Component = styled(Box)`
  height: 50px;
  background: #ededed;
  padding: 8px 16px;
  display: flex;
  align-items: center;
`;

const Wrapper = styled(Box)`
  margin-left: auto; /* pushes everything else to the right */
  & > * {
    margin-left: 2px;
  }
  & :first-of-type {
    font-size: 20px;
    margin-right: 30px;
    margin-top: 3px;
  }
`;

export default function Header() {
  const navigate = useNavigate();

  return (
    <Component>
     
      <IconButton onClick={() => navigate(-1)}>
        <ArrowBack />
      </IconButton>

      <Typography variant="h6" sx={{ ml: 1, fontWeight: 600 }}>
        EventConnect
      </Typography>

      
      <Wrapper>
        <Chat />
        <HeaderMenu />
      </Wrapper>
    </Component>
  );
}
