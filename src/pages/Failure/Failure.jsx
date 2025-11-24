import React from "react";
import "./Failure.css";

function Failure() {
  return (
    <div className="status-page failure-page">
      <div className="icon failure-icon">❌</div>
      <h2>Pago Rechazado</h2>
      <p>
        Lo sentimos, tu pago no pudo ser procesado. Por favor, intenta
        nuevamente.
      </p>
      <a href="/" className="back-link">
        Volver al inicio
      </a>
    </div>
  );
}

export default Failure;
