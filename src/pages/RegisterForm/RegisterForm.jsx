import { React, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import CryptoJS from "crypto-js";
import { loading, register } from "../../redux/reducers/userAuthReducer";

const RegisterForm = () => {
  const [userType, setUserType] = useState("user");
  const Loading = useSelector(loading);
  let userNameRef = useRef();
  let emailRef = useRef();
  let passwordRef = useRef();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    let data = {
      name: userNameRef.current.value,
      email: emailRef.current.value,
      password: passwordRef.current.value,
      userType: userType,
    };
    const encryptedData = CryptoJS.AES.encrypt(
      JSON.stringify(data),
      "rfiwugjwij2938g3929fj92jr3939fal"
    ).toString();
    dispatch(register(encryptedData));
    navigate("/login");
  };

  return (
    <div className="container d-flex align-items-center justify-content-center vh-90">
      <form
        className="bg-dark text-white p-4 rounded mt-4"
        style={{ width: "300px" }}
        onSubmit={handleSubmit}
      >
        <h2 className="text-center">Register Here</h2>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            className="form-control"
            id="name"
            placeholder="Enter your name"
            ref={userNameRef}
            name="name"
            required
          />
        </div>
        <div className="form-floating mt-2">
          <select
            className="form-select"
            id="floatingSelect"
            aria-label="Floating label select example"
            onChange={(event) => {
              setUserType(event.target.value);
            }}
          >
            <option value="user">User</option>
            <option value="seller">Seller</option>
          </select>
          <label htmlFor="floatingSelect">Become Seller Or User</label>
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            className="form-control"
            id="email"
            name="email"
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
            name="password"
            ref={passwordRef}
            minLength={6}
            required
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary"
          style={{ marginTop: "10px" }}
        >
          {Loading ? "Registering" : "Register"}
        </button>
        <Link to="/" className="btn btn-primary btn-block ms-3 mt-2">
          Back To Home
        </Link>
      </form>
    </div>
  );
};

export default RegisterForm;
