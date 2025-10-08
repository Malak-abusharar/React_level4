// @ts-nocheck
import { Outlet } from "react-router-dom";
import * as React from "react";
import { Box } from "@mui/material";
import Appbar from "MUI-components/Appbar";
import Drawerr from "MUI-components/Drawerr";
const drawerWidth = 240;
export default function Root() {
  return (
    <div>
      {/* <Box sx={{ flexGrow: 1 }}> */}
      <Appbar drawerWidth={drawerWidth} />
      <Drawerr drawerWidth={drawerWidth} />
      {/* </Box> */}
      <Box  component="main"
      sx={{ 
        ml: `${drawerWidth}px`,
      display:"flex" ,
    justifyContent:"center",
  mt:"65px"}} 
     >
        <Outlet />
      </Box>
    </div>
  );
}
