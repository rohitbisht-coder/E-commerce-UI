import { useEffect, useState } from "react";
import cardDetailsStyle from "./cardDetails.module.css";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  getSingleProducts,
  loading,
  singleProduct,
} from "../../redux/reducers/ProductReducer";
export const CardDetails = () => {
  const [selectedSize, setSelectedSize] = useState("S");
  const isLoading = useSelector(loading);
  const dispatch = useDispatch();
  const product = useSelector(singleProduct);
  const handleSizeClick = (size) => {
    setSelectedSize(size);
  };
  const { id } = useParams();

  useEffect(() => {
    dispatch(getSingleProducts(id));
  }, [selectedSize]);
  return (
    <>
      <div className={cardDetailsStyle.wrapper}>
        {product ? (
          isLoading ? (
            <div
              className="spinner-border m-auto"
              style={{ width: "3rem", height: "3rem" }}
              role="status"
            >
              <span className="visually-hidden">Loading...</span>
            </div>
          ) : (
            <div className={cardDetailsStyle.card}>
              <div className={cardDetailsStyle.image_section}>
                <img src={product.image} alt="product image" />
              </div>
              <div className={cardDetailsStyle.details_section}>
                <h2>{product.title}</h2>
                <p>{product.description}</p>
                <div className={cardDetailsStyle.price}>
                  <span className={cardDetailsStyle.current_price}>
                    ₹{product.price}
                  </span>
                </div>
                {product.category == "men's clothing" ||
                product.category == "women's clothing" ? (
                  <div className={cardDetailsStyle.sizes}>
                    <p>Size</p>
                    {["S", "M", "L", "XL"].map((size) => {
                      return (
                        <button
                          key={size}
                          className={
                            selectedSize === size
                              ? cardDetailsStyle.selected
                              : " "
                          }
                          onClick={() => handleSizeClick(size)}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                ) : null}
               
                <div className={cardDetailsStyle.actions}>
                  <button className={cardDetailsStyle.add_to_cart}>
                    Add to Cart
                  </button>
                  <button className={cardDetailsStyle.buy_now}>Buy Now</button>
                </div>
              </div>
            </div>
          )
        ) : null}
      </div>
    </>
  );
};
