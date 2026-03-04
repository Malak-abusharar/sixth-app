import "./Home.css";
import React from "react";
import { Typography, Button, Stack, CircularProgress, Box } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import { useGetproductByNameQuery } from '../../Redux/productApi'
import { useDispatch } from 'react-redux'
import { addProduct } from "../../Redux/cartSlice";

const Home = () => {
    const dispatch = useDispatch()
    const { data, error, isLoading } = useGetproductByNameQuery()
  const theme = useTheme();
  if(isLoading){
    return(
        <Box sx={{ display: 'flex' }}>
      <CircularProgress />
    </Box>
    )
  }
  if(error){
    return(
      <Box>
        <Typography variant="body1" color="initial">Error</Typography>
      </Box>
    )
  }
 if (data){
  return (
    <Stack
      direction={"row"}
      sx={{ flexWrap: "wrap", justifyContent: "center" }}
    >
      {data.map((item) => {
        return (
          <Card className="card" key={item.id} sx={{ maxWidth: 277, mb: 6, mx: 2 }}>
            <CardMedia
              component="img"
              height="277"
              image={item.imageLink}
              alt="Paella dish"
            />
            <CardContent>
              <Typography variant="body2" color="text.secondary">
                {item.description}
              </Typography>
            </CardContent>
            <CardActions
              sx={{ justifyContent: "space-between" }}
              disableSpacing
            >
              <Button
                sx={{ textTransform: "capitalize", p: 1, lineHeight: 1.1 }}
                variant="contained"
                color="primary"
                onClick={() => {
                  dispatch(addProduct(item))
                }
                }
              >
                Add to cart
              </Button>

              <Typography
                mr={1}
                variant="body1"
                color={theme.palette.error.light}
              >
                ${item.price}
              </Typography>
            </CardActions>
          </Card>
        );
      })}
    </Stack>
  );
  }
};

export default Home;
