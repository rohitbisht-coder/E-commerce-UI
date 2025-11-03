import SellingProductsStyle from "./seliingProducts.module.css";
import { Card } from "../../component/Card/Card";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import emptyCart from "../../assets/empty_cart.jpg";
import {
  addSellProduct,
  getSellerProduct,
  sellingProducts,
} from "../../redux/reducers/SellerReducer";
import { useNavigate } from "react-router-dom";
export const SellingProducts = () => {
  const navigate = useNavigate()
  const product = useSelector(sellingProducts);
  const dispatch = useDispatch();
  const addProduct = async(e) => {
    e.preventDefault();
  const data = new FormData(e.target);
  await  dispatch(addSellProduct(data));
    dispatch(getSellerProduct());
    e.target.reset()
   navigate("/seller/sellingProducts")
  };
  useEffect(() => {
    dispatch(getSellerProduct());
  }, []);
  return (
    <>
      <div className={`${SellingProductsStyle.container}`}>
        <button
          type="button"
          className="btn btn-success"
          data-bs-toggle="modal"
          data-bs-target="#addProductModel"
        >
          Add Product
        </button>
      </div>
      <div
        className="modal fade"
        id="addProductModel"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">
                Add New Product
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <form
                id="exampleForm"
                onSubmit={addProduct}
                encType="multipart/form-data"
              >
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    ProductTitle
                  </label>
                  <input
                    type="text"
                    name="title"
                    className="form-control"
                    id="name"
                    placeholder="Enter Product Title"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="description" className="form-label">
                    description
                  </label>
                  <input
                    name="description"
                    type="text"
                    className="form-control"
                    id="description"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="price" className="form-label">
                    Price
                  </label>
                  <input
                    type="number"
                    name="price"
                    className="form-control"
                    id="price"
                    required
                  />
                </div>
                <div className="form-floating mt-2">
                  <select
                    className="form-select"
                    id="floatingSelect"
                    aria-label="Floating label select example"
                    name="category"
                    required
                  >
                    <option value="women's clothing">Women's Fashion</option>
                    <option value="men's clothing">Men 's Fashion</option>
                    <option value="jewelery">Jwellery</option>
                    <option value="electronics">Electronic</option>
                  </select>
                  <label htmlFor="floatingSelect">Prduct Category</label>
                </div>
                <div>
                  <label htmlFor="formFileLg" className="form-label">
                    Upload Product Image
                  </label>
                  <input
                    className="form-control form-control-lg"
                    name="image"
                    id="formFileLg"
                    type="file"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-success"
                  data-bs-toggle="modal"
                  data-bs-target="#addProductModel"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      {product.length > 0 ? (
        <div className={SellingProductsStyle.cartParent}>
          {product.map((product, index) => {
            return <Card product={product} isSeller={true} key={index} />;
          })}
        </div>
      ) : (
        <>
          <img src={emptyCart} alt="Snow" style={{ width: "100%" }} />
          <div
            className="centered"
            style={{
              position: "absolute",
              top: "60%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              color: "black",
            }}
          >
            <h1>Your Selling Cart Empty</h1>
          </div>
        </>
      )}
    </>
  );
};
