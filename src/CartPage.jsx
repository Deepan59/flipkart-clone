import React, { useContext } from "react";
import { CartContext } from "./CartContext";
import Cart from "./cart";

const CartPage = () => {
  const { cart } = useContext(CartContext);

  return (
    <div className="p-5">
      <h2 className="text-xl mb-4">My Cart</h2>

      {cart.length === 0 && <p>Cart is empty</p>}

      {cart.map((item, index) => (
        <Cart
          key={index}
          index={index}
          image={item.image}
          name={item.name}
          price={item.price}
        />
      ))}
    </div>
  );
};

export default CartPage;
