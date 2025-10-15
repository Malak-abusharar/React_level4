import {
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useTheme,
} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import CreateIcon from "@mui/icons-material/Create";
import Person2Icon from "@mui/icons-material/Person2";
import DisplaySettingsIcon from "@mui/icons-material/DisplaySettings";
import LogoutIcon from "@mui/icons-material/Logout";
import { useLocation, useNavigate } from "react-router";
import { Brightness4, Brightness7 } from "@mui/icons-material";

export default function Drawerr({
  drawerWidth,
  setmyMode,
  noneOrBlock,
  drawerType,
  hideDrawer,
}) {
  const currentLocation = useLocation();
  // console.log(aaa.pathname)
  let navigate = useNavigate();
  const theme = useTheme();
  const myList = [
    { text: "Home", icon: <HomeIcon />, path: "/" },
    { text: "Create", icon: <CreateIcon />, path: "/create" },
    { text: "Profile", icon: <Person2Icon />, path: "/profile" },
    { text: "Settings", icon: <DisplaySettingsIcon />, path: "/settings" },
  ];

  return (
    <Box component="nav">
    <Drawer
      sx={{
        display: { xs: noneOrBlock, sm: "block" },
        width: `${drawerWidth}px`,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: `${drawerWidth}px`,
          boxSizing: "border-box",
        },
      }}
      variant={drawerType}
      anchor="left"
      open={drawerType === "temporary"}
      onClose={hideDrawer}
    >
      <List>
        <ListItem
          sx={{ display: "flex", justifyContent: "center", mb: "14px" }}
          disablePadding
        >
          <IconButton
            onClick={() => {
              localStorage.setItem(
                "currentMode",
                theme.palette.mode === "dark" ? "light" : "dark"
              );
              setmyMode(theme.palette.mode === "light" ? "dark" : "light");
            }}
            color="inherit"
          >
            {theme.palette.mode === "dark" ? (
              <Brightness7 sx={{ color: "orange" }} />
            ) : (
              <Brightness4 />
            )}
          </IconButton>
        </ListItem>
        <Divider />
      { myList.map((item) => {
          return(
<ListItem
key={item.text}
          sx={{
            bgcolor:
              // @ts-ignore
              currentLocation.pathname === item.path
                // @ts-ignore
                ? theme.palette.favColor.main
                : null,
          }}
          disablePadding
        >
          <ListItemButton
            onClick={() => {
              navigate(item.path);
            }}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItemButton>
        </ListItem>
          )
        }
        )}
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
    </Box>
  );
}
