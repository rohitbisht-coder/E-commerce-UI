import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import { isLoggedIn, userType } from "../../redux/reducers/userAuthReducer";

export const PrivateRoute = () => {
  const isLogin = useSelector(isLoggedIn);
  if (isLogin) {
    return <Outlet />;
  } else {
    return <Navigate to={"/"} />;
  }
};

export const SellerPrivateRoute = () => {
  const userTypee = useSelector(userType);
  if (userTypee == "seller") {
    return <Outlet />;
  } else {
    return <Navigate to={"/"} />;
  }
};
