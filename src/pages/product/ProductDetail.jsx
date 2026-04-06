import { getProductById } from "../../data/products";
import { useParams } from "react-router-dom";

function ProductDetail() {
    const {id} = useParams();
    
    return ( 
        <div>
            <h2>Product Detail</h2>
            <p>ID: {id}</p>
            <p>Name: {getProductById(id)?.name}</p>
            <p>Price: ${getProductById(id)?.price.toFixed(2)}</p>
            <p>Category: {getProductById(id)?.category}</p>
        </div>
     );
}

export default ProductDetail;