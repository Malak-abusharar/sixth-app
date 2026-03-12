import { useGetOneProductNameQuery } from '../../Redux/productApi'
import "./ProductDetails.css"
export default function ProductDetails() {
      const { data, error, isLoading } = useGetOneProductNameQuery(2)
  console.log(data)
  return (
    <div>
      
    </div>
  )
}
