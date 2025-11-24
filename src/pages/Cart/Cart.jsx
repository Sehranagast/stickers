import React from "react";
import "./Cart.css";
import { useCart } from "../../context/CartContext";

const Cart = () => {
  const { cart, increase, decrease, removeItem, clearCart } = useCart();

  const total = cart.reduce(
    (acc, item) =>
      acc + item.quantity * parseFloat(item.price.replace("$", "")),
    0
  );

  return (
    <div className="cart">
      <h1>Carrito de Compras</h1>
      {cart.length === 0 ? (
        <p>No hay productos en el carrito.</p>
      ) : (
        <>
          <ul className="cart-list">
            {cart.map((item, idx) => (
              <li key={idx} className="cart-item">
                <img src={item.imageUrl} alt={item.title} />
                <div>
                  <h3>{item.title}</h3>
                  <p>Precio: {item.price}</p>
                  <p>Cantidad: {item.quantity}</p>
                  <div className="cart-controls">
                    <button onClick={() => increase(item.title)}>+</button>
                    <button onClick={() => decrease(item.title)}>-</button>
                    <button onClick={() => removeItem(item.title)}>
                      Eliminar
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <h2>Total: ${total}</h2>
          <button className="cart-checkout" onClick={clearCart}>
            Finalizar compra
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
