import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";
import ProductCard from "../components/ProductCard";

const Cart = () => {
  const { cartItems = [] } = useContext(UserContext); // default empty array

  return (
    <div style={{ padding:"20px" }}>
      <h1 style={{ fontSize:"2rem", marginBottom:"20px", color:"var(--button-bg)" }}>Your Cart</h1>
      {cartItems.length > 0 ? (
        <div style={{ display:"flex", flexWrap:"wrap", gap:"15px" }}>
          {cartItems.map(item => <ProductCard key={item.id} product={item} showAddToCart={false} />)}
        </div>
      ) : (
        <p style={{color:"var(--text-color)"}}>Your cart is empty.</p>
      )}
    </div>
  );
};

export default Cart;
