import React, { useState } from "react";
import "./ShippingSelector.css";

function ShippingSelector() {
  const [method, setMethod] = useState("standard");

  const handleChange = (e) => {
    setMethod(e.target.value);
  };

  return (
    <div className="shipping-selector">
      <h3>Elegir método de envío</h3>
      <div className={`option ${method === "standard" ? "selected" : ""}`}>
        <input
          type="radio"
          id="standard"
          name="shipping"
          value="standard"
          checked={method === "standard"}
          onChange={handleChange}
        />
        <label htmlFor="standard">Envío Estándar - $300</label>
      </div>
      <div className={`option ${method === "express" ? "selected" : ""}`}>
        <input
          type="radio"
          id="express"
          name="shipping"
          value="express"
          checked={method === "express"}
          onChange={handleChange}
        />
        <label htmlFor="express">Envío Rápido - $600</label>
      </div>
    </div>
  );
}

export default ShippingSelector;
