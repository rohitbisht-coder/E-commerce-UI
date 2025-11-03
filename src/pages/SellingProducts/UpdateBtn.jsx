import { useDispatch } from "react-redux";
import { getSellerProduct, updateProduct } from "../../redux/reducers/SellerReducer";
import { useNavigate } from "react-router-dom";

export const UpdateBtn = ({ productData }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const Product = async(e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    await dispatch(updateProduct(data));
    dispatch(getSellerProduct())
    navigate("/seller/sellingProducts")

  };

  return (
    <>
      <button
        type="button"
        className="btn btn-success mt-3"
        data-bs-toggle="modal"
        data-bs-target={`#${productData._id}`}
      >
        Edit Product
      </button>
      <div
        className="modal fade"
        id={productData._id}
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">
                Edit Product Details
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
                onSubmit={Product}
                encType="multipart/form-data"
              >
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    ProductName
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    name="title"
                    id="name"
                    placeholder="Enter Product name"
                    defaultValue={productData.title}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="" className="form-label">
                    description
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="description"
                    name="description"
                    defaultValue={productData.description}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="price" className="form-label">
                    Price
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    id="price"
                    name="price"
                    defaultValue={productData.price}
                    required
                  />
                </div>
                <div className="mb-3">
                  <input
                    className="form-control"
                    id="price"
                    name="productId"
                    defaultValue={productData._id}
                    required
                    hidden
                  />
                </div>
                <div className="form-floating mt-2">
                  <select
                    className="form-select"
                    id="floatingSelect"
                    aria-label="Floating label select example"
                    name="category"
                    defaultValue={productData.category}
                    required
                  >
                    <option value="men's clothing">Men 's Clothing</option>
                    <option value="Electronic">Electronic</option>
                    <option value="jewelery">Jewelery</option>
                    <option value="women's clothing">Women's clothing</option>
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
                    type="file"
                    required
                  />
                </div>
                <button type="submit" className="btn btn-success">
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
