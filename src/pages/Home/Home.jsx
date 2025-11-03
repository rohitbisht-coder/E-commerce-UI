import { Card } from "../../component/Card/Card";
import { useEffect, useState } from "react";
import homeStyle from "./home.module.css";
import { useDispatch, useSelector } from "react-redux";
import {
  allProducts,
  getAllProducts,
  loading,
} from "../../redux/reducers/ProductReducer";
import Loader from "../Loader/Loader";
export const Home = () => {
  const dispatch = useDispatch();
  const products = useSelector(allProducts);
  const isLoading = useSelector(loading);
  useEffect(() => {
    dispatch(getAllProducts());
  }, []);
  return (
    <>
      <div className={homeStyle.cardParent}>
        {isLoading ? (
          <Loader />
        ) : (
        products.map((val, index) => {
            return <Card product={val} key={index} onCart={false} />;
          })
        )}
      </div>
    </>
  );
};
