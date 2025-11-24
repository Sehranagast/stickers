import React from "react";
import "./QualitySection.css";

function QualitySection() {
  return (
    <section className="quality-section">
      <div className="quality-container">
        <h2>Calidad Garantizada</h2>
        <div className="qualities">
          <div className="quality-item">
            <h3>Resistentes al agua</h3>
            <p>Nuestros stickers soportan lluvia y lavados sin deteriorarse.</p>
          </div>
          <div className="quality-item">
            <h3>Colores vibrantes</h3>
            <p>
              Impresión de alta calidad que mantiene los colores brillantes.
            </p>
          </div>
          <div className="quality-item">
            <h3>Larga duración</h3>
            <p>Materiales duraderos que garantizan una larga vida útil.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default QualitySection;
