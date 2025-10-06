import { Outlet } from 'react-router-dom'
import Typography from '@mui/material/Typography';
export default function Root() {
  return (
    <div>

<Typography 
border="4px solid red" 
// sx={{marginTop:"40px"}}
// sx={{mt:"40px"}}
// mt="40px"
//1= 8px
mt={5}
 className="title" 
 variant="h4">
  hiiiiiiiiiiiiiiiiiiiiiiiiiii
  </Typography>

      <Outlet/>
    </div>
  )
}
