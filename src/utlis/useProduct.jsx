import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setItnitalState } from "./features/products/productSlice";
const useProduct = () => {
  const dispatch = useDispatch();
  // const [allProducts, setAllProducts] = useState([]);
  // const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const allProducts = useSelector((state) => state.allproducts.productsArray);
  console.log("allProducts", allProducts);
  // console.log("products", products);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("https://fakestoreapi.com/products");
        dispatch(setItnitalState(response.data));
        // setProducts(productData.payload);
      } catch {
        console.log("error");
      }
    };
    fetchData();
  }, []);
  return [allProducts,setSelectedCategory, selectedCategory];
};
export default useProduct;
