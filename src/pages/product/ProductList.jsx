import { allProducts } from "../../data/products";
import { Link } from "react-router-dom";

function ProductList({ title, description, filterType }) {
    const filteredProducts = filterType ? allProducts.filter(p => p.category === filterType) : allProducts;

    return ( 
        <div className="py-2">
            <h2>{title}</h2>
            <p>{description}</p>
            <div className="mt-3">
                {filteredProducts.map((product) => (
                    <div key={product.id} className="border p-3 mb-2">
                        <h3>{product.name}</h3>
                        <p>${product.price.toFixed(2)}</p>
                        <p>Category: {product.category}</p>
                        <Link to={`/products/${product.id}`} className="btn btn-outline-success">View Details</Link>
                    </div>
                ))}

            </div>
        </div>
     );
}

export default ProductList;