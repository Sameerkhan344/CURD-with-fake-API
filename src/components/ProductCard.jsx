// // import { useDispatch } from "react-redux";
// // import { additem, removeItem } from "../utlis/features/cart/cartSlice";
// import { Link, NavLink, useLocation } from "react-router";
// import { deleteProduct } from "../api/ProductApi";
// // import { deleteProduct } from "../utlis/features/products/productSlice";

// const ProductCard = ({ item,onDeleteSuccess  }) => {
//   // const dispatch = useDispatch();
//   // const addItemHandler = (item) => dispatch(additem(item));
//   //remove
//   // const removeItemHandler = (item) => {
//   //   dispatch(removeItem(item));
//   // };
//  const handleDelete = async () => {

//     try {
//       const response = await deleteProduct(item.id);

//       if (response.status === 200) {
//         // alert("Deleted Successfully ✅");

//         // Remove from UI
//         onDeleteSuccess(item.id);
//       }

//     } catch (error) {
//       console.log(error);
//       // alert("Delete Failed ❌");
//     }
//   };
//   // console.log(item)
//   const location = useLocation();
//   //conditional rendering
//   const hidebtn = location.pathname === "/cart";

//   return (
//     <div className="shadow-2xl w-fit p-3 cursor-pointer">
//       <Link to={`/products/${item.id}`}>
//         <img className="w-56 h-56" src={item.image} alt="" />
//         <h3 className="font-bold">{item.title}</h3>
//         <span className="overflow-hidden text-ellipsis line-clamp-2">
//           {item.description}
//         </span>
//       </Link>
//       {!hidebtn ? (
//         <button
//           className="mt-2 px-5 py-1 bg-blue-800 text-white rounded-sm font-bold text-center cursor-pointer"
//           onClick={() => addItemHandler(item)}
//         >
//           Add +
//         </button>
//       ) : (
//         <button
//           className="mt-2 px-5 py-1 bg-red-800 text-white rounded-sm font-bold text-center cursor-pointer"
//           // onClick={() => removeItemHandler(item)}
//         >
//           Remove
//         </button>
//       )}
//       <button
//         className="ml-5 mt-2 px-5 py-1 bg-red-800 text-white rounded-sm font-bold text-center cursor-pointer"
//           onClick={()=>handleDelete(item.id)}
//       >
//         Delete
//       </button>

//       <Link to={`/products/update/${item.id}`}>
//         <button className="ml-5 mt-2 px-5 py-1 bg-red-800 text-white rounded-sm font-bold text-center cursor-pointer">
//           Edit
//         </button>
//       </Link>
//     </div>
//   );
// };
// export default ProductCard;

// revise
import { Link } from "react-router-dom";
const ProductCard = ({ item,setProducts }) => {
  const deleteHandler = (id)=>{
    console.log(id)
    try{

      setProducts((prev)=> prev.filter((item)=> item.id !== id))
    }
catch(error){
  console.log(error)
}
  }
  return (
    <div className="shadow-2xl w-fit p-3 cursor-pointer">
      <Link to={`/products/${item.id}`}>
        <img className="w-56 h-56" src={item.image} alt="" />
        <h3 className="font-bold">{item.title}</h3>
        <span className="overflow-hidden text-ellipsis line-clamp-2">
          {item.description}
        </span>
      </Link>
      <Link to={`/products/update/${item.id}`}>
        <button className="ml-5 mt-2 px-5 py-1 bg-blue-600 text-white rounded-sm font-bold text-center cursor-pointer">
          Edit
        </button>
      </Link>
     
        <button className="ml-5 mt-2 px-5 py-1 bg-red-800 text-white rounded-sm font-bold text-center cursor-pointer" onClick={()=> deleteHandler(item.id)}>
          Delete
        </button>

    </div>
  );
};
export default ProductCard;
