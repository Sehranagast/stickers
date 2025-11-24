import React from "react";
import "./Success.css";

function Success() {
  return (
    <div className="status-page success-page">
      <div className="icon success-icon">✔️</div>
      <h2>¡Compra Exitosa!</h2>
      <p>
        Tu pedido ha sido procesado correctamente. Te hemos enviado un correo
        con los detalles de tu compra.
      </p>
      <a href="/" className="back-link">
        Volver al inicio
      </a>
    </div>
  );
}

export default Success;
