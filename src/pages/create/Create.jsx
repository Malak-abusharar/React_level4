import { Box, Button, InputAdornment, styled, TextField } from "@mui/material";
import "./Create.css";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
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
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit = ({ title, price }) => {
    price= Number(price)
    fetch("http://localhost:3000/mydata", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, price }),
    }).then(() => {
      navigate("/");
    });
  };

  return (
    <Box
      onSubmit={handleSubmit(onSubmit)}
      autoComplete="off"
      sx={{ width: "360px" }}
      component="form"
    >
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
        {...register("title", {
          required: { value: true, message: "Reqires field" },
          minLength: { value: 3, message: "minmum lenght is 3" },
        })}
        error={Boolean(errors.title)}
        helperText={
          Boolean(errors.title) ? errors.title?.message.toString() : null
        }
      />
      <TextField
        // error={}
        error={Boolean(errors.price)}
        label="Amount"
        sx={{ mt: "22px", display: "block" }}
        slotProps={{
          input: {
            startAdornment: <InputAdornment position="start">$</InputAdornment>,
          },
        }}
        variant="filled"
        type="number"
        {...register("price", {
          required: { value: true, message: "Reqires field" },
        })}
        helperText={
          Boolean(errors.title) ? errors.price?.message.toString() : null
        }
      />
      <ColorButton
        type="submit"
        onClick={(params) => {}}
        sx={{ mt: "20px" }}
        variant="contained"
      >
        Submit
        <ArrowForwardIosIcon />
      </ColorButton>
    </Box>
  );
}
