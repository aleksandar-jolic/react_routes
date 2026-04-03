import { Link, NavLink } from 'react-router-dom';
import logo from '../assets/react.svg';

function MainHeader() {
    return ( 
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <Link className="navbar-brand" to="/">
        <img src={logo} alt="RouteOPedia Logo" width="30" height="30" className="d-inline-block align-text-top" />
    </Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNavDropdown">
      <ul className="navbar-nav me-auto my-2 mb-lg-0">
        <li className="nav-item">
          <NavLink className="nav-link" to="/contact">Contact</NavLink>
        </li> 
        <li className="nav-item">
          <NavLink className="nav-link" to="/products">Product</NavLink>
        </li> 
      </ul>
    </div>
  </div>
</nav>
     );
}

export default MainHeader;