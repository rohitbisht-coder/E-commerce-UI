import CartIcon from "../../assets/cart.png";
import LoginIcon from "../../assets/Log in.png";
import LogOut from "../../assets/Log Out.png";
import MyOrderIcon from "../../assets/basket.png";

import HomeIcon from "../../assets/home.png";

import { NavLink } from "react-router-dom";
import { Category } from "../Category/Category";
import { useDispatch, useSelector } from "react-redux";
import {
  getLoginUser,
  isLoggedIn,
  logOutUser,
  userType,
} from "../../redux/reducers/userAuthReducer";
import { useEffect } from "react";
export const Navabar = () => {
  const loginCheck = useSelector(isLoggedIn);
  const checkUserType = useSelector(userType);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getLoginUser());
  });
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container-fluid">
          <NavLink className="navbar-brand" to="/">
            E-Commerce
          </NavLink>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasNavbar"
            aria-controls="offcanvasNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
            className="collapse navbar-collapse d-none d-lg-flex"
            id="navbarNav"
          >
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <NavLink className="nav-link active" aria-current="page" to="/">
                  <span>
                    <img
                      src={HomeIcon}
                      alt="Home"
                      style={{
                        height: "38px",
                        width: "36.79px",
                        margin: " 0 8px",
                      }}
                    />
                  </span>
                  Home
                </NavLink>
              </li>
              {checkUserType == "seller" ? (
                <li className="nav-item">
                  <NavLink
                    className="nav-link active"
                    aria-current="page"
                    to="seller/sellingProducts"
                  >
                    <span>
                      <img
                        style={{
                          height: "38px",
                          width: "36.79px",
                          margin: " 0 8px",
                        }}
                        src={MyOrderIcon}
                        alt="products"
                      />
                    </span>
                    Selling Products
                  </NavLink>
                </li>
              ) : null}
              <li className="nav-item">
                <NavLink
                  className="nav-link active"
                  aria-current="page"
                  to={loginCheck ? "user/cart" : "/login"}
                >
                  <span>
                    <img
                      style={{
                        height: "38px",
                        width: "36.79px",
                        margin: " 0 8px",
                      }}
                      src={CartIcon}
                      alt="cart"
                    />
                  </span>
                  Cart
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className="nav-link active"
                  aria-current="page"
                  to={loginCheck ? "user/myOrders" : "/login"}
                >
                  <span>
                    <img
                      style={{
                        height: "38px",
                        width: "36.79px",
                        margin: " 0 8px",
                      }}
                      src={MyOrderIcon}
                      alt="order"
                    />
                  </span>
                  My Orders
                </NavLink>
              </li>

              {loginCheck ? (
                <li className="nav-item">
                  <NavLink
                    className="nav-link active"
                    aria-current="page"
                    onClick={() => {
                      dispatch(logOutUser());
                    }}
                  >
                    <span>
                      <img
                        style={{
                          height: "38px",
                          width: "36.79px",
                          margin: " 0 8px",
                        }}
                        src={LogOut}
                        alt="logout"
                      />
                    </span>
                    LogOut
                  </NavLink>
                </li>
              ) : (
                <li className="nav-item">
                  <NavLink
                    className="nav-link active"
                    aria-current="page"
                    to="/login"
                  >
                    <span>
                      <img
                        style={{
                          height: "38px",
                          width: "36.79px",
                          margin: " 0 8px",
                        }}
                        src={LoginIcon}
                        alt="login"
                      />
                    </span>
                    Login
                  </NavLink>
                </li>
              )}
            </ul>
          </div>
          <div
            className="offcanvas offcanvas-start bg-dark text-white d-lg-none  w-60"
            tabIndex="-1"
            id="offcanvasNavbar"
            aria-labelledby="offcanvasNavbarLabel"
            style={{ width: "200px" }}
          >
            <div className="offcanvas-header">
              <h5 className="offcanvas-title" id="offcanvasNavbarLabel">
                Menu
              </h5>
              <button
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              ></button>
            </div>
            <div className="offcanvas-body w-30">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <NavLink
                    className="nav-link active"
                    aria-current="page"
                    to="/"
                  >
                    <span>
                      <img
                        style={{
                          height: "38px",
                          width: "36.79px",
                          margin: " 0 8px",
                        }}
                        src={HomeIcon}
                        alt="Home"
                      />
                    </span>
                    Home
                  </NavLink>
                </li>
                {checkUserType == "seller" ? (
                  <li className="nav-item">
                    <NavLink
                      className="nav-link active"
                      aria-current="page"
                      to="seller/sellingProducts"
                    >
                      <span>
                        <img
                          style={{
                            height: "38px",
                            width: "36.79px",
                            margin: " 0 8px",
                          }}
                          src={MyOrderIcon}
                          alt="products"
                        />
                      </span>
                      Selling Products
                    </NavLink>
                  </li>
                ) : null}

                <li className="nav-item">
                  <NavLink
                    className="nav-link active"
                    aria-current="page"
                    to={loginCheck ? "user/cart" : "/login"}
                  >
                    <span>
                      <img
                        style={{
                          height: "38px",
                          width: "36.79px",
                          margin: " 0 8px",
                        }}
                        src={CartIcon}
                        alt="cart"
                      />
                    </span>
                    Cart
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    className="nav-link active"
                    aria-current="page"
                    to={loginCheck ? "user/myOrders" : "/login"}
                  >
                    <span>
                      <img
                        style={{
                          height: "38px",
                          width: "36.79px",
                          margin: " 0 8px",
                        }}
                        src={MyOrderIcon}
                        alt="order"
                      />
                    </span>
                    My Orders
                  </NavLink>
                </li>

                {loginCheck ? (
                  <li className="nav-item">
                    <NavLink
                      className="nav-link active"
                      aria-current="page"
                      onClick={() => {
                        dispatch(logOutUser());
                      }}
                    >
                      <span>
                        <img
                          style={{
                            height: "38px",
                            width: "36.79px",
                            margin: " 0 8px",
                          }}
                          src={LogOut}
                          alt="logout"
                        />
                      </span>
                      LogOut
                    </NavLink>
                  </li>
                ) : (
                  <li className="nav-item">
                    <NavLink
                      className="nav-link active"
                      aria-current="page"
                      to="/login"
                    >
                      <span>
                        <img
                          style={{
                            height: "38px",
                            width: "36.79px",
                            margin: " 0 8px",
                          }}
                          src={LoginIcon}
                          alt="login"
                        />
                      </span>
                      Login
                    </NavLink>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </nav>
      <Category />
    </>
  );
};
