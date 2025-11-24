import React from "react";
import "./Product.css";

function Product() {
  // Datos de ejemplo del producto
  const product = {
    name: "Sticker Pack 1",
    image: "/images/pack1.png",
    description:
      "Una colección de stickers únicos para decorar tus accesorios.",
    price: 500,
  };

  return (
    <div className="product-page">
      <div className="product-detail">
        <img src={product.image} alt={product.name} className="product-image" />
        <div className="product-info">
          <h2>{product.name}</h2>
          <p className="product-description">{product.description}</p>
          <p className="product-price">${product.price}</p>
          <button className="add-to-cart">Agregar al Carrito</button>
        </div>
      </div>
    </div>
  );
}

export default Product;
