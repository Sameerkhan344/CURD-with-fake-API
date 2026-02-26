import { useSelector } from "react-redux";
import { NavLink } from "react-router";

const Header = () =>{
    const cartItems = useSelector((state)=> state.cart.items);
    const allProducts = useSelector((state)=> state.allproducts.productsArray);
    return <div className="flex justify-between items-center p-5 shadow-lg">
        <h1 className="text-2xl">HeaderLog</h1>
        <ul className="flex">
            <li className="text-lg mx-5">
                <NavLink to={"/"}>Home</NavLink>
            </li>
            <li className="text-lg mx-5">
                <NavLink to={"/about"}>About</NavLink>
            </li>
            <li className="text-lg mx-5">
                <NavLink to={"/contact"}>Contact</NavLink>
            </li>
            <li className="text-lg mx-5">
                <NavLink to={"/cart"}>Cart ({cartItems.length})</NavLink>
            </li>
            <li className="text-lg mx-5">
                <NavLink to={"/all-products"}>Products ({allProducts.length})</NavLink>
            </li>
            {/* <li className="text-lg mx-5">About</li>
            // <li className="text-lg mx-5">Contact</li>
            <li className="text-lg mx-5">Cart</li> */}
            <button className="text-lg mx-5 bg-blue-500 text-white px-3 rounded-xs cursor-pointer">Login</button>
        </ul>
    </div>;
}
export default Header;