import { Divider, Drawer,List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar } from '@mui/material'
import HomeIcon from '@mui/icons-material/Home';
import CreateIcon from '@mui/icons-material/Create';
import Person2Icon from '@mui/icons-material/Person2';
import DisplaySettingsIcon from '@mui/icons-material/DisplaySettings';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate } from "react-router";

export default function Drawerr({drawerWidth}) {
   let navigate = useNavigate();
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
        <Toolbar />
        <Divider />
    <List>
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
