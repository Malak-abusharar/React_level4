import { Box, IconButton, Paper, Typography } from "@mui/material";
import "./Home.css";
import CloseIcon from "@mui/icons-material/Close";
import { useEffect, useState } from "react";
export default function Home() {
  const [mydata, setmydata] = useState([]); // console.log(themeee)
  useEffect(() => {
    fetch("http://localhost:3000/mydata")
      .then((response) => response.json())
      .then((data) => setmydata(data));
  }, []);
  // console.log(mydata);
  let totalPrice = 0;
  const handleDelete = (item) => {
                fetch(`http://localhost:3000/mydata/${item.id}`, {
                  method: "DELETE",
                });
const newArr = mydata.filter((myObject)=> {
  return myObject.id !== item.id
})

                setmydata(newArr)
              }
  return (
    <Box>
      {mydata.map((item) => {
        totalPrice += item.price;
        return (
          <Paper
            key={item.id}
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
              {item.title}
            </Typography>
            <Typography
              variant="h6"
              sx={{
                mr: "33px",
                fontWeight: 500,
                fontSize: "1.4em",
                opacity: "0.8",
              }}
            >
              {item.price}
            </Typography>
            <IconButton
              onClick={() => {
                handleDelete(item)
              }
              }
              sx={{ position: "absolute", top: "0", right: "0" }}
            >
              <CloseIcon sx={{ fontSize: "20px" }} />
            </IconButton>
          </Paper>
        );
      })}
      <Typography mt="50px" textAlign="center" variant="h5">
        you Spend ${totalPrice}
      </Typography>
    </Box>
  );
}
