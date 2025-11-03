import { Navabar } from "./component/Navbar/Navbar";
import './app.css';
import { Home } from "./pages/Home/Home";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CardDetails } from "./component/CardDetails/CardDetails";
import LoginForm from "./pages/LoginForm/LoginForm";
import RegisterForm from "./pages/RegisterForm/RegisterForm"
import {SellingProducts} from "./pages/SellingProducts/SellingProducts"
import { Cart } from "./pages/Cart/Cart";
import { Provider } from "react-redux";
import { store } from "./redux/store/store";
import { FilterProductCategory } from "./pages/FilterProductCategory/FilterProductCategory";
import { PrivateRoute, SellerPrivateRoute } from "./pages/PrivateRoutes/PrivateRoutes";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { Order } from "./pages/Orders/Order";
import { Error } from "./pages/ErrorPage/Error";

function App() {
  return (
    <Provider store={store}>
    <ToastContainer autoClose={500}/>
    <BrowserRouter>
 <Navabar/>
 <Routes>
<Route  path="/" element={<Home/>}/>
<Route  path="/product/:id" element={<CardDetails/>}/>
<Route  path="/*" element={<Error/>}/>

<Route  path="/filter/:category" element={<FilterProductCategory/>}/>
<Route path="/user" element={<PrivateRoute/>}>
<Route  path="myOrders" element={<Order/>}/>
<Route  path="cart" element={<Cart/>}/>
</Route>
<Route  path="/login" element={<LoginForm/>}/>
<Route  path="/login/register" element={<RegisterForm/>}/>
<Route path="/seller" element={<SellerPrivateRoute/>}>
 <Route  path="sellingProducts" element={<SellingProducts/>}/>
 </Route>
 </Routes>

    </BrowserRouter>
    </Provider>
   
  
  );
}

export default App;
