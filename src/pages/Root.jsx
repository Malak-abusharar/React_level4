import { Outlet } from "react-router-dom";
import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import { Typography, Link, Avatar } from "@mui/material";
export default function Root() {
  return (
    <div>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar>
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
      </Box>
      <Outlet/>
    </div>
  );
}
