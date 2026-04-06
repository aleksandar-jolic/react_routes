import { NavLink, Outlet } from "react-router-dom";

function ProductLayout() {
    return ( 
        <div className="container-fluid">
            <div className="row">
                <div className="col-12">
                    <h1 className="mb-3">Products</h1>
                    <p>Discover our wide range of products.</p>
                    <nav className="mb-3 border rounded">
                        <div className="p-3">
                            <div className="d-flex gap-2 flex-wrap">
                                <NavLink to="." end className="btn btn-outline-success">
                                    All Products
                                </NavLink>
                                <NavLink to="electronics" className="btn btn-outline-success">
                                    Electronics
                                </NavLink>
                                <NavLink to="clothing" className="btn btn-outline-success">
                                    Clothing
                                </NavLink>
                                <NavLink to="books" className="btn btn-outline-success">
                                    Books
                                </NavLink>
                            </div>
                        </div>
                    </nav>
                    <Outlet />
                </div>
            </div>
        </div>
     );
}

export default ProductLayout;