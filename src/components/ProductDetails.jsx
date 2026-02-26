// // import axios from "axios";
// import { useEffect, useState } from "react";
// import { useParams } from "react-router";
// // import ProductCard from "./ProductCard";
// import { getSingleProduct } from "../api/ProductApi";

// const ProductDetails = () => {
//   const { id } = useParams();
//   const [product, setProduct] = useState(null);
//   // const [productInfo, setProductInfo] = useState(null);
//   //   useEffect(() => {
//   //     const fetchProductDets = async () => {
//   //       const response = await axios.get(
//   //         "https://fakestoreapi.com/products/" + id,
//   //       );
//   //       console.log(response.data);
//   //       setProductInfo(response.data);
//   //     };
//   //     fetchProductDets();
//   //   }, []);
//   useEffect(() => {
//     const fetchProductDets = async () => {
//       try {
//         const response = await getSingleProduct(id);
//         //   console.log(response.data);
//         setProduct(response.data);
//       } catch (error) {
//         console.log(error);
//       }
//     };
//     fetchProductDets();
//   }, [id]);
//   if (!product) return <h2>Loading...</h2>;
//   return (
//     <div className="text-center p-5">
//       <img src={product.image} className="w-60 m-auto" />
//       <h2>{product.title}</h2>
//       <p>{product.description}</p>
//       <h3>₹ {product.price}</h3>
//     </div>
//   );
// };

// export default ProductDetails;

import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getSingleProduct } from "../api/ProductApi";
const ProductDetails = () => {
    const [product, setProduct] = useState([]);
  const { id } = useParams();
  useEffect(() => {
    const getSingleProductData = async () => {
      try {
        const res = await getSingleProduct(id);
        setProduct(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    getSingleProductData();
  }, [id]);
  if (!product) return <h1>Loading.....</h1>;
  return (
    <div className="text-center p-5">
      <img src={product.image} className="w-60 m-auto" />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <h3>₹ {product.price}</h3>
    </div>
  );
};

export default ProductDetails;
