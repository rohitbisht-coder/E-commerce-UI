import { useEffect } from "react";
import cartStyle from "./cart.module.css";
import { Card } from "../../component/Card/Card";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  cart,
  getCartAllProducts,
  loading,
} from "../../redux/reducers/userCartReducer";
import { TotalPrice } from "../../component/TotalPrice/TotalPrice";
import emptyCart from "../../assets/empty_cart.jpg";
import Loader from "../Loader/Loader";
export const Cart = () => {
  const dispatch = useDispatch();
  const isLoading = useSelector(loading);
  const cartItems = useSelector(cart);
  useEffect(() => {
    dispatch(getCartAllProducts());
  }, []);
  return (
    <>
      {cartItems.length < 1 ? (
        <div
          style={{
            position: "relative",
            textAlign: "center",
            color: "white",
          }}
        >
          <img src={emptyCart} alt="Snow" style={{ width: "100%" }} />
          <div
            className="centered"
            style={{
              position: "absolute",
              top: "20%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              color: "black",
            }}
          >
            <h1>Cart Is Empty</h1>
            <Link className="btn btn-success" to={"/"}>
              Add Item To Cart
            </Link>
          </div>
        </div>
      ) : isLoading ? (
        <Loader />
      ) : (
        <>
          {" "}
          <TotalPrice />
          <div className={cartStyle.cardParent}>
            {cartItems.map((products, index) => {
              return (
                <Card
                  product={products.product}
                  quantity={products.quantity}
                  onCart={true}
                  key={index}
                />
              );
            })}
          </div>{" "}
        </>
      )}
    </>
  );
};
