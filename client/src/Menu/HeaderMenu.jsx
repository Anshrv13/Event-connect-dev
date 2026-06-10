import React ,{ useState } from "react";
import { MoreVert } from "@mui/icons-material";
import { Menu, MenuItem, styled } from "@mui/material"

export default function HeaderMenu() {
    const MenuOption = styled(MenuItem)`
        font-size: 14px;
        padding: 15px 60px 5px 24px;
        color: #4a4a4a;
    `

    const [open, setOpen] = useState(null);

    const handleClose = ()=> {
        setOpen(null);
    }

    const handleClick = (e)=> {
        setOpen(e.currentTarget);
    }

  return (
    <>
      <MoreVert onClick = {handleClick} />
      <Menu
        anchorEl={open}
        // getContentAnchorel={null}
        keepMounted
        open={open}
        onClose={handleClose}
        anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'center'
        }}
        transformOrigin={{
            vertical: 'top',
            horizontal: 'right'
        }}
      >
        <MenuOption onClick={handleClose}>Profile</MenuOption>
      </Menu>
    </>
  );
}
