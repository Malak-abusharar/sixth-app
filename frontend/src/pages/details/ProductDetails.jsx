import { useParams } from "react-router-dom";
import { useGetOneProductNameQuery } from "../../Redux/productApi";
import "./ProductDetails.css";
import { Badge, Box, Button, CircularProgress, IconButton, styled, Typography } from "@mui/material";
import { useRef, useState } from "react";
import DetailsThumb from "./DetailsThumb";
import { addProduct, decreaseQuantity, increaseQuantity } from "../../Redux/cartSlice";
import { Add, Remove } from "@mui/icons-material";
import { useDispatch, useSelector } from 'react-redux'
export default function ProductDetails() {
        // @ts-ignore
        const {selectedProducts, selectedProductsID} = useSelector((state) => state.cartt)
    const dispatch = useDispatch()
  let { id } = useParams();
  const { data, error, isLoading } = useGetOneProductNameQuery(id);
  const [index, setIndex] = useState(0);
const myRef = useRef(null);
  const handleTab = (index) => {
    setIndex(index)
    const images = myRef.current.children;
    for(let i=0; i<images.length; i++){
      images[i].className = images[i].className.replace("active", "");
    }
    images[index].className = "active";
  }
  
const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
  },
}));
  const productQuantity = (itemAPI) => {
    const myProduct = selectedProducts.find((itemUser) => {
      return itemUser.id === itemAPI.id
    }
    )
    return myProduct.quantity 
  }

  if (isLoading) {
    return (
      <Box sx={{ display: "flex" }}>
        <CircularProgress />
      </Box>
    );
  }
  if (error) {
    return (
      <Box>
        <Typography variant="body1" color="initial">
          Error
        </Typography>
      </Box>
    );
  }
  if (data) {
    return (
      <div className="app details-page">
        <div className="details">
          <div className="big-img">
            <img src={data.imageLink[index]} alt="" />
          </div>

          <div className="box">
            <div className="row">
              <h2>{data.productName}</h2>
              <span>${data.price}</span>
            </div>
            {/* <Colors colors={data.colors} /> */}

            <p>{data.description}</p>
            <DetailsThumb
              images={data.imageLink}
              tab={handleTab}
              myRef={myRef}
            />
              {selectedProductsID.includes(data.id)? (<div style={{ display: "flex", alignItems: "center",marginTop:"30px" }}>
      
          <IconButton color="primary" sx={{mr: "10px" }} 
          onClick={() => {dispatch(decreaseQuantity(data))}}>
            <Remove fontSize="small"/>
          </IconButton>
        
          <StyledBadge badgeContent={productQuantity(data)} color="primary" />
  <IconButton color="primary" sx={{ ml: "10px" }} 
          onClick={() => {dispatch(increaseQuantity(data))}}>
            <Add fontSize="small"/>
          </IconButton>

        </div>
) : (    <Button
                sx={{ textTransform: "capitalize", p: 1, lineHeight: 1.1 }}
                variant="contained"
                color="primary"
                onClick={() => {
                  dispatch(addProduct(data))
                }
                }
              >
              Add to cart
              </Button>)}
            {/* <button className="cart">Add to cart</button> */}
          </div>
        </div>
      </div>
    );
  }
}
