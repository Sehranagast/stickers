import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>
          © {new Date().getFullYear()} StickerShop. Todos los derechos
          reservados
        </p>
        <p>
          Contacto:{" "}
          <a href="mailto:nachingast@gmail.com">nachingast@gmail.com</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
