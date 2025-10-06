import { Outlet } from 'react-router-dom'
import Typography from '@mui/material/Typography';
export default function Root() {
  return (
    <div>

<Typography 
// color="common.black"
// color="primary.main"
color="secondary.main"

mt={5}

 variant="h4">
  hiiiiiiiiiiiiiiiiiiiiiiiiiii
  </Typography>

      <Outlet/>
    </div>
  )
}
