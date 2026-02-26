// // import axios from "axios";
// // import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate, useParams } from "react-router-dom";
// // import { updateProduct } from "../utlis/features/products/productSlice";
// import ProductForm from "./ProductForm";
// import { getSingleProduct, updateProduct } from "../api/ProductApi";
// import { useEffect, useState } from "react";
// const ProductUpdate = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   //   const dispatch = useDispatch();
//   //   const product = useSelector((state) =>
//   //     state.allproducts.productsArray.find((item) => item.id === Number(id)),
//   //   );
//   //   useEffect(() => {
//   //     const fetchDataUpdate = async () => {
//   //       const response = await axios.put(
//   //         "https://fakestoreapi.com/products/" + id,
//   //       );
//   //       console.log(response.data);
//   //     //   navigate("/products");
//   //     };
//   //     fetchDataUpdate();
//   //   }, []);
//   const [product, setProduct] = useState(null);

//   useEffect(() => {
//     const fetchProduct = async () => {
//       try {
//         const res = await getSingleProduct(id);
//         setProduct(res.data);
//       } catch (error) {
//         console.log(error);
//         // alert("Failed to load product ❌");
//       }
//     };

//     fetchProduct();
//   }, [id]);
//   const handleUpdate = async (formData) => {
//     try {
//       const response = await updateProduct(id, formData);

//       console.log("Update Response:", response);

//       if (response.status === 200) {
//         // alert("Product Updated Successfully ✅");
//       }
//     } catch (error) {
//       console.log(error);
//     //   alert("Update Failed ❌");
//     }
//   };

//   if (!product) return <h2>Loading...</h2>;
//   return (
//     <div>
//       <div className="text-center py-10">
//         <ProductForm initialData={product} onSubmit={handleUpdate} />
//       </div>
//     </div>
//   );
// };
// export default ProductUpdate;

import { useParams } from "react-router";
import ProductForm from "./ProductForm";

import { useEffect, useState } from "react";
import { getSingleProduct, updateProduct } from "../api/ProductApi";

const ProductUpdate = () => {
  const [product, setProduct] = useState();
  const { id } = useParams();
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getSingleProduct(id);
        setProduct(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, [id]);
  const handleUpdate = async (formData) => {
    try {
      const res = await updateProduct(id, formData);
        setProduct(res.data);
      if (res.status === 200) {
        // alert("Product Updated Successfully");
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      ProductUpdate {id}
      <ProductForm initialData={product} onSubmit={handleUpdate} />
    </div>
  );
};

export default ProductUpdate;
