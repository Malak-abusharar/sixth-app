import { useParams } from 'react-router-dom';
import { useGetOneProductNameQuery } from '../../Redux/productApi'
import "./ProductDetails.css"
import { Box, CircularProgress, Typography } from '@mui/material';
export default function ProductDetails() {
    let {id} = useParams();
      const { data, error, isLoading } = useGetOneProductNameQuery(id)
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
  if(data){
  return (
    <div>
    id:  {data.id}
    </div>
  )
}
}
