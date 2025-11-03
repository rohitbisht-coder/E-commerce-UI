import { Link } from "react-router-dom";
import ErrorIcon from "../../assets/error.png";
export const Error = () => {
  return (
    <div
      style={{
        position: "relative",
        textAlign: "center",
        color: "white",
      }}
    >
      <img src={ErrorIcon} alt="Snow" style={{ width: "90%" }} />
      <div
        className="centered"
        style={{
          position: "absolute",
          top: "90%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          color: "#fff44f",
        }}
      >
        <h1>Don't Panic....It is From Our Side</h1>
        <Link className="btn btn-warning" to={"/"}>
          Back To Home
        </Link>
      </div>
    </div>
  );
};
