import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import { useCart } from "../../context/CartContext";

const Navbar = () => {
  const { cart } = useCart();
  const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          StickerShop
        </Link>
        <div className="navbar-links">
          <Link to="/">Inicio</Link>
          <Link to="/shop">Tienda</Link>
          <Link to="/cart">Carrito ({totalCount})</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
