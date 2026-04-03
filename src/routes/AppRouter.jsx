import { Routes, Route } from 'react-router-dom';
import Contact from '../pages/Contact';
import NotFound from '../pages/NotFound';
import Home from '../pages/Home';
import ProductList from '../pages/product/ProductList';


function AppRouter() {
    return (  
        <Routes>
            <Route path="/" element={<Home />} /> 
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/products" element={<ProductList />} />
        </Routes>
    );
}

export default AppRouter;