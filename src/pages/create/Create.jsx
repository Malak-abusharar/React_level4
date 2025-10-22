import { Box, Button, InputAdornment, styled, TextField } from "@mui/material";
import "./Create.css";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
const ColorButton = styled(Button)(({ theme }) => ({
  // @ts-ignore
  backgroundColor: theme.palette.malak.main,
  "&:hover": {
    // @ts-ignore
    backgroundColor: theme.palette.malak.main,
    scale: "0.9",
  },
}));
export default function Create() {
  const [title, settitle] = useState("");
    const [titleError, settitleError] = useState(false);
  const [price, setprice] = useState(0);
      const [priceError, setpriceError] = useState(false);

  const navigate = useNavigate();
  return (
    <Box autoComplete="off" sx={{ width: "360px" }} component="form">
      <TextField
        onChange={(eo) => {
          settitle(eo.target.value);
        }}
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
          error={titleError}
      />
      <TextField
        error={priceError}
        onChange={(eo) => {
          setprice(Number(eo.target.value));
        }}
        fullWidth={true}
        label="Amount"
        sx={{ mt: "22px", display: "block" }}
        slotProps={{
          input: {
            startAdornment: <InputAdornment position="start">$</InputAdornment>,
          },
        }}
        variant="filled"
        type="number"
      />
      <ColorButton
        onClick={(params) => {
          settitleError(true)
          setpriceError(true)
          if(title){
              settitleError(false)
          }
          if(price){
            setpriceError(false)
          }
        if(title.trim()){

            fetch("http://localhost:3000/mydata", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ title, price }),
          }).then(() => {
            navigate("/");
          });
        }
        }}
        sx={{ mt: "20px" }}
        variant="contained"
      >
        Submit
        <ArrowForwardIosIcon />
      </ColorButton>
    </Box>
  );
}
