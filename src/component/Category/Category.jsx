import categoryStyle from "./category.module.css";
import { Link } from "react-router-dom";
import jwelleryIcon from "../../assets/jwellery.jpg";
import clotherIcon from "../../assets/clothes.webp";
import electronicIcon from "../../assets/electronics.webp";
export const Category = () => {
  return (
    <div className={categoryStyle.wrapper}>
      <div className={categoryStyle.container}>
        <Link to={"/filter/men's clothing"}>
          <img src={clotherIcon} className="d-block w-10" alt="..." />
          <span>Men's Fashion</span>
        </Link>
        <Link to={"/filter/women's clothing"}>
          <img src={clotherIcon} className="d-block w-10" alt="..." />
          <span>Women's Fashion</span>
        </Link>
        <Link to={"/filter/jewelery"}>
          <img
            src={jwelleryIcon}
            className="d-block"
            style={{
              width: "80px",
              height: "80px",
              mixBlendMode: "color-burn",
            }}
            alt="..."
          />
          <span>Jwellery</span>
        </Link>
        <Link to={"/filter/electronics"}>
          <img src={electronicIcon} className="d-block w-10" alt="..." />
          <span>Electronics</span>
        </Link>
      </div>
    </div>
  );
};
