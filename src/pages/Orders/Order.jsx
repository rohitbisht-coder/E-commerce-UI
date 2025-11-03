import { useDispatch, useSelector } from "react-redux";
import { OrderTable } from "../../component/OrderTable/OrderTable";
import { useEffect } from "react";
import {
  gettAllOrder,
  loading,
  totalOrder,
} from "../../redux/reducers/userCartReducer";
import OrderIcon from "../../assets/ecom_image.jpg";
import { Link } from "react-router-dom";
import Loader from "../Loader/Loader";
export const Order = () => {
  const order = useSelector(totalOrder);
  const dispatch = useDispatch();
  const isLoading = useSelector(loading);
  useEffect(() => {
    dispatch(gettAllOrder());
  }, []);

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : order.length ? (
        order.map((val, index) => {
          return <OrderTable order={val} key={index} />;
        })
      ) : (
        <div
          style={{
            position: "relative",
            textAlign: "center",
            color: "white",
          }}
        >
          <img src={OrderIcon} alt="Snow" style={{ width: "100%" }} />
          <div
            className="centered"
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              color: "black",
            }}
          >
            <h1>No orders Found</h1>
            <Link className="btn btn-success" to={"/"}>
              Back To Home
            </Link>
          </div>
        </div>
      )}
    </>
  );
};
