import React from "react";
import "./ShippingHero.css";

function ShippingHero() {
  return (
    <section className="shipping-hero">
      <div className="hero-container">
        <div className="shipping-text">
          <h1>Envíos a Todo el País</h1>
          <p>
            ¡Disfrutá de envíos gratuitos en compras superiores a $X! Recibí tus
            stickers en la puerta de tu casa, sin demoras.
          </p>
        </div>
        <img
          src="/images/shipping.png"
          alt="Envío de stickers"
          className="shipping-image"
        />
      </div>
    </section>
  );
}

export default ShippingHero;
