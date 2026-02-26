// // import { useEffect, useMemo, useState } from "react";
// // import DropdownFilter from "./DropdownFilter";
// // import ProductCard from "./ProductCard";
// // import { useDispatch, useSelector } from "react-redux";
// // import { setItnitalState } from "../utlis/features/products/productSlice.jsx";
// // import axios from "axios";
// // import { Link, NavLink } from "react-router";

// // const Home = () => {
// //   const dispatch = useDispatch();
// //   const [selectedCategory, setSelectedCategory] = useState("All");
// //   const allProducts = useSelector((state) => state.allproducts.productsArray);
// //   console.log("allProducts", allProducts);
// //   // console.log("products", products);

// //   useEffect(() => {
// //     const fetchData = async () => {
// //       try {
// //         const response = await axios.get("https://fakestoreapi.com/products");
// //         dispatch(setItnitalState(response.data));
// //         // setProducts(productData.payload);
// //         // console.log(response.data);
// //       } catch (error){
// //         console.log(error);
// //       }
// //     };
// //     fetchData();
// //   }, []);
// //   const uniqueCategories = useMemo(() => {
// //     const categories = [
// //       ...new Set(allProducts.map((product) => product.category)),
// //     ];
// //     categories.unshift("All");
// //     // console.log(products);
// //     return categories;
// //   }, [allProducts]);

// //   const CategoryHandlerChange = (e) => {
// //     setSelectedCategory(e.target.value);
// //   };

// //   const filterProduct = useMemo(() => {
// //     if (selectedCategory === "All") {
// //       return allProducts;
// //     }
// //     return allProducts.filter(
// //       (product) => product.category === selectedCategory,
// //     );
// //   }, [allProducts, selectedCategory]);
// //   //   console.log(filterProduct);

// //   return (
// //     <div className="w-10/12 m-auto py-5">
// //       <div className="flex item-center">
// //         <DropdownFilter
// //           uniqueCategories={uniqueCategories}
// //           CategoryHandlerChange={CategoryHandlerChange}
// //           selectedCategory={selectedCategory}
// //         />
// //         <NavLink
// //           to={"/add-product"}
// //           className="ml-5 px-5 py-1 bg-green-800 text-white rounded-sm font-bold text-center cursor-pointer"
// //         >
// //           <button>Add product</button>
// //         </NavLink>
// //       </div>
// //       <div className="grid grid-cols-4 gap-5">
// //         {filterProduct.map((item) => {
// //           return <ProductCard key={item.id} item={item} />;
// //         })}
// //       </div>
// //     </div>
// //   );
// // };
// // export default Home;

// import { useEffect, useState } from "react";
// import { getAllProducts } from "../api/ProductApi";
// import ProductCard from "../components/ProductCard";
// // import DropdownFilter from "./DropdownFilter";
// import { Link, NavLink } from "react-router";
// const Home = () => {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//      const fetchData = async () => {
//     try {
//       const res = await getAllProducts();
//       setProducts(res.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   fetchData();
//   }, []);
//   // 👇 Pass delete handler to card
//   const handleDeleteFromUI = (id) => {
//     setProducts((prev) =>
//       prev.filter((item) => item.id !== id)
//     );
//   };

//   return (
//     <div className="w-10/12 m-auto py-5">

//        <div className="flex item-center">
//         {/* <DropdownFilter
//           uniqueCategories={uniqueCategories}
//           CategoryHandlerChange={CategoryHandlerChange}
//           selectedCategory={selectedCategory}
//         /> */}
//         <NavLink
//           to={"/add-product"}
//           className="ml-5 px-5 py-1 bg-green-800 text-white rounded-sm font-bold text-center cursor-pointer"
//         >
//           <button>Add product</button>
//         </NavLink>
//       </div>
//     <div className="grid grid-cols-4 gap-5 p-5">
//       {products.map((item) => (
//         <ProductCard key={item.id} item={item} onDeleteSuccess ={handleDeleteFromUI }/>
//       ))}
//     </div>
//     </div>
//   );
// };

// export default Home;

import { useEffect, useState } from "react";
import { getAllProducts } from "../api/ProductApi";
import ProductCard from "./ProductCard";
import { Link } from "react-router-dom";
const Home = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchProductDatat = async () => {
      try {
        const res = await getAllProducts();
        // console.log(res.data);
        setProducts(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchProductDatat();
  }, []);
  return (
    <div className="w-10/12 m-auto py-5">
    
      {/* <DropdownFilter
//           uniqueCategories={uniqueCategories}
//           CategoryHandlerChange={CategoryHandlerChange}
//           selectedCategory={selectedCategory}
//         /> */}
      <div className="flex item-center">
        <Link
          to={"/add-product"}
          className="ml-5 px-5 py-1 bg-green-800 text-white rounded-sm font-bold text-center cursor-pointer"
        >
          <button>Add product</button>
        </Link>
      </div>
      <div className="grid grid-cols-4 gap-5 p-5">
        {products.map((item) => (
          <ProductCard key={item.id} item={item} setProducts={setProducts}/>
        ))}
      </div>
    </div>
  );
};
export default Home;
