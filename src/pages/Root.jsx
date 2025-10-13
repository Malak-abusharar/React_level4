// @ts-nocheck
import { Outlet } from "react-router-dom";
import * as React from "react";
import { Box } from "@mui/material";
import Appbar from "MUI-components/Appbar";
import Drawerr from "MUI-components/Drawerr";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { useState } from "react";
import { teal,grey} from '@mui/material/colors';
import CssBaseline from "@mui/material/CssBaseline";
const drawerWidth = 240;
export default function Root() {
  const [mode, setmyMode] = useState(
    localStorage.getItem("currentMode") === null
      ? "light"
      : localStorage.getItem("currentMode") === "light"
      ? "light"
      : "dark"
  );
  const darkTheme = createTheme({
    palette: {
      mode,
      ...(mode === "light"
        ? {
            // palette values for Light mode
            malak: {
              main: "#647488",
            },
            favColor:{
              main:grey[300]
            },
          }
        : {
            // palette values for dark mode
            malak: {
              main: teal[500],
            },
              favColor:{
              main: grey[600]
            },
          }),
    },
  });
  const [noneOrBlock, setnoneOrBlock] = useState("none");
    const [drawerType, setdrawerType] = useState("permanent");
  const showDrawer = () => {
      setdrawerType("temporary")
              setnoneOrBlock("block")
}
const hideDrawer = (params) => {
      setdrawerType("permanent")

        setnoneOrBlock("none")
}

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <div>
        {/* <Box sx={{ flexGrow: 1 }}> */}
        <Appbar drawerWidth={drawerWidth} showDrawer={showDrawer}/>
        <Drawerr drawerWidth={drawerWidth} setmyMode={setmyMode} noneOrBlock={noneOrBlock} drawerType={drawerType} hideDrawer={hideDrawer}/>
        {/* </Box> */}
        <Box
          component="main"
          sx={{
            ml: {sm:`${drawerWidth}px`},
            display: "flex",
            justifyContent: "center",
            mt: "65px",
          }}
        >
          <Outlet />
        </Box>
      </div>
    </ThemeProvider>
  );
}
