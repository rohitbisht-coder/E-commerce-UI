import { useState } from "react";
import cartProdutsStyle from "./card.module.css";
import { Link, useNavigate } from "react-router-dom";
import { UpdateBtn } from "../../pages/SellingProducts/UpdateBtn";
import { useDispatch, useSelector } from "react-redux";
import { isLoggedIn } from "../../redux/reducers/userAuthReducer";
import { toast } from "react-toastify";
import {
  addToCart,
  updateQuantity,
  removeProductFromCart,
  getCartAllProducts,
  totalCalculate,
} from "../../redux/reducers/userCartReducer";
import { deleteSellerProduct, getSellerProduct } from "../../redux/reducers/SellerReducer";

export const Card = ({ product, quantity, onCart, isSeller }) => {
  const [addCartLoading, setAddCartLoading] = useState(false);
  const [removeCartLoading, setremoveCartLoading] = useState(false);
  const [Quantity, setQuantity] = useState(quantity);
  const loginCheck = useSelector(isLoggedIn);
  const Navigate = useNavigate();
  const dispatch = useDispatch();

  return  (
    <div className={`${cartProdutsStyle.card} card`}>
      <Link to={`/product/${product._id}`}>
        <img
          src={`http://localhost:5100/${product.image}`}
          className={`${cartProdutsStyle.cartImg} card-img-top`}
          alt="productImg"
        />
        <div
          className="card-body p-1"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-evenly",
          }}
        >
          <p className="m-0">{product.title.slice(0, 50)}...</p>
          <p className="card-title">
            <strong>${Math.floor(product.price)}</strong>
          </p>
        </div>
      </Link>

      <div className={cartProdutsStyle.btnParent}>
        {onCart ? (
          <select
            className="form-select"
            id="floatingSelect"
            aria-label="Floating label select example"
            onClick={(e) => {
              e.preventDefault();
            }}
            onChange={async (event) => {
              await dispatch(
                updateQuantity({
                  productId: product._id,
                  quantity: event.target.value,
                })
              );
              setQuantity(event.target.value);
              dispatch(totalCalculate());
            }}
          >
            <option defaultChecked>Selected Quantity {Quantity}</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
        ) : null}
        {isSeller ? (
          <>
            <button
              className="btn btn-danger mt-3"
              onClick={async(e) => {
                e.preventDefault();
                await dispatch(deleteSellerProduct(product._id));
                  dispatch(getSellerProduct())
              }}
            >
              Delete Product
            </button>
            <UpdateBtn productData={product} />
          </>
        ) : onCart ? (
          <button
            className="btn btn-primary mt-2"
            onClick={async (e) => {
              e.preventDefault();
              setremoveCartLoading(true);
              await dispatch(removeProductFromCart(product._id));
              setremoveCartLoading(false);
              dispatch(getCartAllProducts());
            }}
          >
            {removeCartLoading ? "Removing From" : "Remove From Cart"}
          </button>
        ) : (
          <button
            className="btn btn-primary"
            onClick={async (event) => {
              event.preventDefault();
              if (loginCheck) {
                setAddCartLoading(true);
                await dispatch(addToCart(product._id));
                setAddCartLoading(false);
              } else {
                toast.warning("Please Login To Continue");
                Navigate("/login");
              }
            }}
          >
            {addCartLoading ? "Adding to cart" : "Add To Cart"}
          </button>
        )}
      </div>
    </div>
  );
};
