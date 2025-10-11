import { AppBar, Avatar, IconButton, Link, Toolbar, Typography } from '@mui/material'
import React from 'react'
import Menu from '@mui/icons-material/Menu';
export default function Appbar({drawerWidth,setnoneOrBlock}) {
  return (
      <AppBar sx={{ width: {sm: `calc(100% - ${drawerWidth}px)`}, ml: {xs:0 , sm: `${drawerWidth}px`} }} position="static">
          <Toolbar>
            <IconButton onClick={() => {
              setnoneOrBlock("block")
            }
            }
            sx={{display:{sm:"none"}}} aria-label="">
<Menu/>
            </IconButton>
            <Link
              href="/"
              underline="none"
              color="inherit"
              sx={{
                flexGrow: 1,
                textDecoration: "none",
                "&:hover": { fontSize: "17px" },
              }}
            >
              My expenses
            </Link>

            {/* <Button color="inherit">malak</Button> */}
            <Typography mr={2} variant="body1" color="inherit">
              malak
            </Typography>
            <Avatar
              alt="Remy Sharp"
              // src="https://mui.com/static/images/avatar/1.jpg" />
              src="./images/user3.webp"
            />
          </Toolbar>
        </AppBar>
  )
}
