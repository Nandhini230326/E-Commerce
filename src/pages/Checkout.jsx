import React from "react";
import { useSelector } from "react-redux";

const CheckoutDetails = () => {
  const cartItems = useSelector((state) => state.cart?.items || []);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  return (
    <div className="container mt-4">
      <h2>Checkout Details</h2>
      <hr />

      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        cartItems.map((item) => (
          <p key={item.id}>
            {item.name} — Qty: {item.quantity || 1}
          </p>
        ))
      )}

      <h4 className="mt-3">Total: ₹{total}</h4>
    </div>
  );
};

export default CheckoutDetails;