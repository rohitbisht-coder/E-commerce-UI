import React, { useRef } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import CryptoJS from "crypto-js";
import { login } from "../../redux/reducers/userAuthReducer";

const LoginForm = () => {
  let emailRef = useRef();
  let passwordRef = useRef();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const loginFun = (e) => {
    e.preventDefault();
    let data = {
      email: emailRef.current.value,
      password: passwordRef.current.value,
    };
    const encryptedData = CryptoJS.AES.encrypt(
      JSON.stringify(data),
      "rfiwugjwij2938g3929fj92jr3939fal"
    ).toString();
    dispatch(login(encryptedData));
    navigate("/");
  };

  return (
    <div className="container d-flex align-items-center justify-content-center vh-90">
      <form
        className="bg-dark text-white p-4 rounded mt-5"
        style={{ width: "300px" }}
        onSubmit={loginFun}
      >
        <h2 className="text-center">Login</h2>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            className="form-control"
            id="email"
            placeholder="Enter your email"
            ref={emailRef}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            className="form-control"
            id="password"
            placeholder="Password"
            ref={passwordRef}
            required
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary btn-block"
          style={{ marginTop: "10px" }}
        >
          Login
        </button>
        <Link
          style={{ marginLeft: "20px" }}
          className="text-white"
          to="register"
        >
          Register new user?
        </Link>
      </form>
    </div>
  );
};

export default LoginForm;
