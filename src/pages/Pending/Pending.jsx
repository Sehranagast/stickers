import React from "react";
import "./Pending.css";

function Pending() {
  return (
    <div className="status-page pending-page">
      <div className="icon pending-icon">⌛</div>
      <h2>Pago Pendiente</h2>
      <p>
        Tu pago está en proceso de verificación. Te notificaremos una vez se
        confirme.
      </p>
      <a href="/" className="back-link">
        Volver al inicio
      </a>
    </div>
  );
}

export default Pending;
