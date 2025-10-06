import { Outlet } from 'react-router-dom'
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button'
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
export default function Root() {
  return (
    <div>


<Button endIcon={<DeleteIcon/>}
sx={{mr:"auto",ml:"auto", display:"flex"}}
 variant="contained" 
 color="primary">
  Click here</Button>
  <IconButton color="info" size="small">
    <MenuIcon fontSize="inherit"/>
  </IconButton>
      <Outlet/>
    </div>
  )
}
