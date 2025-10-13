// @ts-nocheck
import { Outlet } from "react-router-dom";
import * as React from "react";
import { Box } from "@mui/material";
import Appbar from "MUI-components/Appbar";
import Drawerr from "MUI-components/Drawerr";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { useState } from "react";
import CssBaseline from "@mui/material/CssBaseline";
import getDesignToken from '../styles/MyTheme'
const drawerWidth = 240;
export default function Root() {
  const [mode, setmyMode] = useState(
    localStorage.getItem("currentMode") === null
      ? "light"
      : localStorage.getItem("currentMode") === "light"
      ? "light"
      : "dark"
  );
  const [noneOrBlock, setnoneOrBlock] = useState("none");
  const [drawerType, setdrawerType] = useState("permanent");
  const showDrawer = () => {
    setdrawerType("temporary");
    setnoneOrBlock("block");
  };
  const hideDrawer = (params) => {
    setdrawerType("permanent");

    setnoneOrBlock("none");
  };
const theme = React.useMemo(() => createTheme(getDesignToken(mode)),[mode]);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div>
        {/* <Box sx={{ flexGrow: 1 }}> */}
        <Appbar drawerWidth={drawerWidth} showDrawer={showDrawer} />
        <Drawerr
          drawerWidth={drawerWidth}
          setmyMode={setmyMode}
          noneOrBlock={noneOrBlock}
          drawerType={drawerType}
          hideDrawer={hideDrawer}
        />
        {/* </Box> */}
        <Box
          component="main"
          sx={{
            ml: { sm: `${drawerWidth}px` },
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
