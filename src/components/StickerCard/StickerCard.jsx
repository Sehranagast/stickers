import React, { useState } from "react";
import "./StickerCard.css";
import { useCart } from "../../context/CartContext";

const StickerCard = ({ name, price, imageUrl }) => {
  const { addItem } = useCart();
  const [showModal, setShowModal] = useState(false);

  const handleAdd = () => {
    addItem({ title: name, price, imageUrl });
  };

  return (
    <>
      <div className="sticker-card">
        <img
          src={imageUrl}
          alt={name}
          className="sticker-card-image"
          onClick={() => setShowModal(true)}
        />
        <h3 className="sticker-card-title">{name}</h3>
        <p className="sticker-card-price">${price}</p>
        <button className="sticker-card-button" onClick={handleAdd}>
          Agregar al carrito
        </button>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content">
            <img src={imageUrl} alt={name} />
          </div>
        </div>
      )}
    </>
  );
};

export default StickerCard;
