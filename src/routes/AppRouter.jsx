import { Routes, Route } from 'react-router-dom';
import Contact from '../pages/Contact';
import NotFound from '../pages/NotFound';
import Home from '../pages/Home';
import ProductList from '../pages/product/ProductList';
import ProductDetail from '../pages/product/ProductDetail';
import Electronics from '../pages/product/productCategory/Electronics';
import Clothing from '../pages/product/productCategory/Clothing';
import Books from '../pages/product/productCategory/Books';
import ProductLayout from '../layouts/ProductLayout';
import AllProducts from '../pages/product/productCategory/AllProducts';

function AppRouter() {
    return (  
        <Routes>
            <Route path="/" element={<Home />} /> 
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/products1" element={<ProductList />} />
            <Route path="/products" element={<ProductLayout />} >
                <Route index element={<AllProducts />} /> 
                <Route path="electronics" element={<Electronics />} />
                <Route path="clothing" element={<Clothing />} />
                <Route path="books" element={<Books />} />
            </Route>
            <Route path="/products/:id" element={<ProductDetail />} />
        </Routes>
    );
}

export default AppRouter;