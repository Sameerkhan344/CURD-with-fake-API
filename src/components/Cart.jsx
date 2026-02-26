import { useSelector } from "react-redux";
import ProductCard from "./ProductCard";

const Cart = () => {
  const cardItemData = useSelector((store) => store.cart.items);
  console.log(cardItemData);
  return (
    <>
      {cardItemData.map((items) => (
        <ProductCard key={items.id} item={items} />
      ))}
    </>
  );
};
export default Cart;
