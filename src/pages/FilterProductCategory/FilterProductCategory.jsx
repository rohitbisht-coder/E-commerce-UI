import { useEffect } from "react";
import { Card } from "../../component/Card/Card";
import { useDispatch, useSelector } from "react-redux";
import {
  categoryProduct,
  getCategoryProduct,
  loading,
} from "../../redux/reducers/ProductReducer";
import { useParams } from "react-router-dom";
import Loader from "../Loader/Loader";

export const FilterProductCategory = () => {
  const dispatch = useDispatch();
  const product = useSelector(categoryProduct);
  const isLoading = useSelector(loading);
  const { category } = useParams();
  const css = {
    display: "flex",
    flexWrap: "wrap",
    width: "80%",
    margin: "0 auto",
  };

  useEffect(() => {
    dispatch(getCategoryProduct(category));
  }, [category]);

  return (
    <div style={css}>
      {isLoading ? (
        <Loader />
      ) : (
        product.map((val, index) => {
          return <Card product={val} key={index} />;
        })
      )}
    </div>
  );
};
