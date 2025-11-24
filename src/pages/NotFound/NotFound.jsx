import React from "react";
import "./NotFound.css";

function NotFound() {
  return (
    <div className="not-found">
      <h2>404: Página no encontrada</h2>
      <p>Lo sentimos, la página que buscas no existe.</p>
      <a href="/" className="back-link">
        Volver al inicio
      </a>
    </div>
  );
}

export default NotFound;
