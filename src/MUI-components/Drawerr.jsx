import { Button, Divider, Drawer,IconButton,List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar, useTheme } from '@mui/material'
import HomeIcon from '@mui/icons-material/Home';
import CreateIcon from '@mui/icons-material/Create';
import Person2Icon from '@mui/icons-material/Person2';
import DisplaySettingsIcon from '@mui/icons-material/DisplaySettings';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate } from "react-router";
import { Brightness4, Brightness7 } from '@mui/icons-material';

export default function Drawerr({drawerWidth, setmyMode}) {
   let navigate = useNavigate();
   const theme = useTheme()
  return (
          <Drawer
        sx={{
          width: `${drawerWidth}px`,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width:`${drawerWidth}px`,
            boxSizing: 'border-box',
          },
        }}
        variant="permanent"
        anchor="left"
      >
      {/* <Button onClick={() => {
        setmyMode(theme.palette.mode === "light"?"dark":"light")
      }
      }
      variant="contained" color="warning">dark</Button> */}
    
        {/* <Toolbar /> */}
        
    <List>
 <ListItem sx={{display:"flex", justifyContent:"center",mb:"14px"}} disablePadding>
        <IconButton
onClick={() => {
        setmyMode(theme.palette.mode === "light"?"dark":"light")
      }
      }color="inherit">

{theme.palette.mode === "dark" ? <Brightness7 sx={{color:"orange"}} /> : <Brightness4/>}
</IconButton>
</ListItem>
<Divider />
       <ListItem disablePadding>
            <ListItemButton onClick={() => {
              navigate("/")
            }
            } >
              <ListItemIcon>
                <HomeIcon />
              </ListItemIcon>
              <ListItemText primary="Home" />
            </ListItemButton>
          </ListItem>
        
               <ListItem disablePadding>
            <ListItemButton onClick={() => {
              navigate("/create")
            }
            } >
              <ListItemIcon>
                <CreateIcon/>
              </ListItemIcon>
              <ListItemText primary="Create" />
            </ListItemButton>
          </ListItem>
                 <ListItem disablePadding>
            <ListItemButton>
              <ListItemIcon>
                <Person2Icon/>
              </ListItemIcon>
              <ListItemText primary="Profile" />
            </ListItemButton>
          </ListItem>
                 <ListItem disablePadding>
            <ListItemButton>
              <ListItemIcon>
                <DisplaySettingsIcon/>
              </ListItemIcon>
              <ListItemText primary="Settings" />
            </ListItemButton>
          </ListItem>
                   <ListItem disablePadding>
            <ListItemButton>
              <ListItemIcon>
                <LogoutIcon/>
              </ListItemIcon>
              <ListItemText primary="Logout" />
            </ListItemButton>
          </ListItem>
    </List>
      
    
      </Drawer>
  )
}
