import { Box, IconButton, Paper, Typography, useTheme } from "@mui/material";
import "./Home.css";
import CloseIcon from "@mui/icons-material/Close";
export default function Home() {
  const themeee = useTheme()
  // console.log(themeee)
  return (
    <Box>
      <Paper
        sx={{
          position: "relative",
          width: "360px",
          display: "flex",
          justifyContent: "space-between",
          mt: "22px",
          pt: "28px",
          pb: "10px",
        }}
      >
        <Typography variant="h6" sx={{ ml: "16px", fontSize: "1.3em" }}>
          Gym
        </Typography>
        <Typography variant="h6" sx={{
          mr:"33px",
          fontWeight:500,
          fontSize: "1.4em",
          opacity:"0.8",
        }}>100$</Typography>
        <IconButton sx={{ position: "absolute", top: "0", right: "0" }}>
          <CloseIcon sx={{fontSize:"20px"}}/>
        </IconButton>
      </Paper>
          <Typography color={themeee.palette.
// @ts-ignore
          favColor.main} mt={15} variant="h5">haya</Typography>
    </Box>
  );
}
