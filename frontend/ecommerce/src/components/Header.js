import React from 'react';
import { LinkContainer } from 'react-router-bootstrap';
import { Navbar, Nav } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../actions/useractions';
import SearchBox from './searchbox';
import FilterBar from './FilterBar';
import './Header.css'; // Custom CSS file for hover effect

const Header = ({ selectedCategory, onCategoryChange }) => {
  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;
  const productsList = useSelector((state) => state.productsList);
  const { products } = productsList;
  const dispatch = useDispatch();

  const logoutHandler = () => {
    dispatch(logout());
  };

  const categories = products ? [...new Set(products.map((p) => p.productcategory))] : [];

  return (
    <Navbar expand="lg" bg="dark" variant="dark" className="shadow-sm">
      <div className="container-fluid">
        <LinkContainer to="/">
          <Nav.Link className="navbar-brand fw-bold fs-4 link-hover">SONI ELECTRONICS</Nav.Link>
        </LinkContainer>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarColor02"
          aria-controls="navbarColor02"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarColor02">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <LinkContainer to="/">
                <Nav.Link className="nav-link active link-hover">
                  Home <i className="fa-solid fa-house"></i>
                </Nav.Link>
              </LinkContainer>
            </li>

            <li className="nav-item">
              <LinkContainer to="/cart">
                <Nav.Link className="nav-link active link-hover">
                  Cart <i className="fa-solid fa-cart-shopping"></i>
                </Nav.Link>
              </LinkContainer>
            </li>

            <LinkContainer to="/profile">
              <Nav.Link className="nav-link text-white link-hover">Account</Nav.Link>
            </LinkContainer>

            <LinkContainer to="/myorders">
              <Nav.Link className="nav-link text-white link-hover">
                View Orders <i className="fa-solid fa-bag-shopping"></i>
              </Nav.Link>
            </LinkContainer>

            {userInfo ? (
              <li className="nav-item dropdown">
                <Nav.Link
                  className="nav-link dropdown-toggle link-hover"
                  data-bs-toggle="dropdown"
                  role="button"
                  aria-haspopup="true"
                  aria-expanded="false"
                >
                  Welcome {userInfo.name}
                </Nav.Link>
                <ul className="dropdown-menu" onClick={logoutHandler}>
                  <li>
                    <Nav.Link className="dropdown-item">Logout</Nav.Link>
                  </li>
                </ul>
              </li>
            ) : (
              <li className="nav-item dropdown">
                <Nav.Link
                  className="nav-link dropdown-toggle link-hover"
                  data-bs-toggle="dropdown"
                  role="button"
                  aria-haspopup="true"
                  aria-expanded="false"
                >
                  New User?
                </Nav.Link>
                <ul className="dropdown-menu">
                  <li>
                    <LinkContainer to="/login">
                      <Nav.Link className="dropdown-item">Login</Nav.Link>
                    </LinkContainer>
                  </li>
                  <li>
                    <LinkContainer to="/signup">
                      <Nav.Link className="dropdown-item">Sign Up</Nav.Link>
                    </LinkContainer>
                  </li>
                </ul>
              </li>
            )}
          </ul>

          {/* FilterBar + SearchBox inline */}
          <div
            className="d-flex align-items-center gap-2 p-2 rounded"
            style={{ backgroundColor: '#080608ff' }}
          >
           
            <SearchBox />
          </div>
        </div>
      </div>
    </Navbar>
  );
};

export default Header;
