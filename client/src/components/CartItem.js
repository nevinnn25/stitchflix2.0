import React from 'react';

const CartItem = ({ item }) => {
  if (!item) return null;
  return (
    <div className="cart-item">
      <h4>{item.name}</h4>
      <p>${item.price}</p>
    </div>
  );
};

export default CartItem;
