// // import { useState } from "react";

// // import axios from "axios";
// // import { useDispatch } from "react-redux";
// // import { addProductToTop } from "../utlis/features/products/productSlice";
// import ProductForm from "./ProductForm";
// // import { useNavigate } from "react-router-dom";
// import { createProduct } from "../api/ProductApi";
// const AddProduct = () => {
//   //   const location = useLocation();
//   //   const navigate = useNavigate();
//   //   const addPageNavigate = () => {
//   //     if (location.pathname === "/add-product") {
//   //       navigate("/");
//   //     }
//   //   };
//   //   const [allProducts] = useProduct();
//   //   const dispatch = useDispatch();
//   //   const handleAdd = (formData) => {
//   //     // dispatch(addProduct(formData));
//   //     dispatch(addProductToTop(formData));
//   //     navigate("/");
//   //   };

//   //   const [newProductData, setNewProductData] = useState({
//   //     id: "0",
//   //     title: "",
//   //     description: "",
//   //     price: "0",
//   //     category: "",
//   //     image: "",
//   //   });
//   //   console.log(product)

//   //   const handleAdd = async (e) => {
//   //     e.preventDefault();
//   //     // 3. Create FormData object
//   //     try {
//   //       // POST request
//   //       const response = await axios.post(
//   //         "https://fakestoreapi.com/products",
//   //         newProductData,
//   //       );
//   //       // 3. Push in existing array immutably
//   //       dispatch(addProductToTop(response.data));

//   //       // 6. Reset form state after success
//   //       setNewProductData({
//   //         id: "0",
//   //         title: "",
//   //         price: "0",
//   //         description: "",
//   //         category: "",
//   //         image: "",
//   //       });
//   //     //   alert("Product Added!");
//   //       //   console.log(response);
//   //     } catch (error) {
//   //       console.log(error);
//   //     }
//   //     console.log("submit", newProductData);
//   //   };
//   //   console.log(products);

//   const handleAdd = async (formData) => {
//     try {
//       const response = await createProduct(formData);

//       // console.log("Response:", response);

//       if (response.status === 200 || response.status === 201) {
//         // alert("Product Added Successfully ✅");
//       }
//       // navigate("/all-products");
//     } catch (error) {
//       console.log(error);
//       //   alert("Something went wrong ❌");
//     }
//   };

//   return (
//     <div className="text-center py-10">
//       <ProductForm onSubmit={handleAdd} />
//     </div>
//   );
// };
// export default AddProduct;

import { useState } from "react";
import { createProduct } from "../api/ProductApi";
import ProductForm from "./ProductForm";
const AddProduct = () => {
  const [product, setProduct] = useState([]);

  const handleAdd = async (formData) => {
    try {
      const res = await createProduct(formData);
    //   console.log(res.data);
      setProduct((prev)=> [...prev, res.data]);
      if(res.status === 200 || res.status === 201){
        // alert("product added")
      }
    } catch (error) {
      console.log(error);
    }
  };

//   let shim = product.length === 0;
  console.log(product);
  return (
    <div>
      <ProductForm onSubmit={handleAdd} />
      {/* {shim ? (
        "No data"
      ) : (
        <div>
          {product.map((items, index) => (
            <div key={index}>
                <h3>{items.title}</h3>
                <h3>{items.description}</h3>
            </div>
          ))}
        </div>
      )} */}
    </div>
  );
};

export default AddProduct;
