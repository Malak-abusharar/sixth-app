import { useParams } from "react-router-dom";
import { useGetOneProductNameQuery } from "../../Redux/productApi";
import "./ProductDetails.css";
import { Box, CircularProgress, Typography } from "@mui/material";
import { useRef, useState } from "react";
import DetailsThumb from "./DetailsThumb";
export default function ProductDetails() {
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
            {/* <Colors colors={item.colors} /> */}

            <p>{data.description}</p>
            <DetailsThumb
              images={data.imageLink}
              tab={handleTab}
              myRef={myRef}
            />
            <button className="cart">Add to cart</button>
          </div>
        </div>
      </div>
    );
  }
}
