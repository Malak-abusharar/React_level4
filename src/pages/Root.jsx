// @ts-nocheck
import { Outlet } from "react-router-dom";
import * as React from "react";
import Appbar from 'MUI-components/Appbar'
import Drawerr from 'MUI-components/Drawerr'
const drawerWidth = 240;
export default function Root() {
  return (
    <div>
      {/* <Box sx={{ flexGrow: 1 }}> */}
      <Appbar drawerWidth={drawerWidth}/>
<Drawerr drawerWidth={drawerWidth}/>
      {/* </Box> */}
      <Outlet/>
    </div>
  );
}
