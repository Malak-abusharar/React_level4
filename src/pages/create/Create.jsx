import { Box, Button, InputAdornment, styled, TextField } from "@mui/material";
import "./Create.css";
import { purple } from "@mui/material/colors";
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
const ColorButton = styled(Button)(({ theme }) => ({
     [theme.breakpoints.down('md')]: {
      backgroundColor: theme.palette.secondary.main,
      width: "300px"
    },
  // @ts-ignore
  backgroundColor: theme.palette.malak.main,
  "&:hover": {
    // @ts-ignore
    backgroundColor: theme.palette.malak.main,
    scale: "0.9"
  },
}));
export default function Create() {
  return (
    <Box sx={{ width: "360px" }} component="form">
      <TextField
        fullWidth={true}
        label="Transaction Title"
        sx={{ mt: "22px", display: "block" }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">👉</InputAdornment>
            ),
          },
        }}
        variant="filled"
      />
      <TextField
        fullWidth={true}
        label="With normal TextField"
        sx={{ mt: "22px", display: "block" }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">ff</InputAdornment>
            ),
          },
        }}
        variant="filled"
      />
      <ColorButton sx={{mt:"20px"}}
       variant="contained">Submit<ArrowForwardIosIcon/></ColorButton>
    </Box>
  );
}
