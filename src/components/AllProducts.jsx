// import { useEffect, useState } from "react";
// import { getAllProducts } from "../api/ProductApi";
// import ProductCard from "./ProductCard";


// const AllProducts = ()=>{
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     getAllProducts()
//       .then((res) => setProducts(res.data))
//       .catch((err) => console.log(err));
     
//   }, []);
// console.log(products);
//     return <ul>
//         {products.map((products)=>{
//             return (
//                 <li key={products.id}>
//                     <ProductCard item={products}/>
//                 </li>
//             )
//         })}
//     </ul>
// }
// export default AllProducts;

import React from 'react'

const AllProducts = () => {
  return (
    <div>AllProducts</div>
  )
}

export default AllProducts