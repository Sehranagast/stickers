import React from "react";
import "./AddToCartNotification.css";

const AddToCartNotification = ({ visible }) => {
  return (
    <div className={`add-to-cart-notification ${visible ? "show" : ""}`}>
      Producto agregado al carrito 🛒
    </div>
  );
};

export default AddToCartNotification;
