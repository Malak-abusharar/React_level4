// @ts-nocheck
import { Outlet } from "react-router-dom";
import * as React from "react";
import { Box } from "@mui/material";
import Appbar from "MUI-components/Appbar";
import Drawerr from "MUI-components/Drawerr";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { useState } from "react";
import { teal, cyan, deepPurple} from '@mui/material/colors';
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
              main:deepPurple[700]
            },
          }
        : {
            // palette values for dark mode
            malak: {
              main: teal[500],
            },
              favColor:{
              main: cyan[700]
            },
          }),
    },
  });
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <div>
        {/* <Box sx={{ flexGrow: 1 }}> */}
        <Appbar drawerWidth={drawerWidth} />
        <Drawerr drawerWidth={drawerWidth} setmyMode={setmyMode} />
        {/* </Box> */}
        <Box
          component="main"
          sx={{
            ml: `${drawerWidth}px`,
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
