import { useDispatch, useSelector } from "react-redux";
import totalStyle from "./totalprice.module.css";
import { makeOrder, totalPrice } from "../../redux/reducers/userCartReducer";
import { useEffect, useState } from "react";
import { totalCalculate } from "../../redux/reducers/userCartReducer";
import { useNavigate } from "react-router-dom";
export const TotalPrice = () => {
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  const navigate = useNavigate();
  let total = useSelector(totalPrice);
  useEffect(() => {
    dispatch(totalCalculate());
  }, []);
  return (
    <aside className={totalStyle.totalPrice}>
      <p>TotalPrice:- ${total}/-</p>
      <button
        className={totalStyle.purchaseBtn}
        onClick={async () => {
          setLoading(true);
          await dispatch(makeOrder(total));
          setLoading(false);
          navigate("/user/myOrders");
        }}
      >
        {isLoading ? "Purchasing" : "Purchase"}
      </button>
    </aside>
  );
};
