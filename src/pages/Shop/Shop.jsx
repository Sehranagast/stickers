import React from "react";
import "./Shop.css";
import StickerCard from "../../components/StickerCard/StickerCard";
import stickers from "../../data/stickers"; // Asegurate que esta ruta sea correcta

const Shop = () => {
  return (
    <div className="shop">
      <div className="shop-container">
        <h1>Tienda</h1>
        <div className="shop-grid">
          {stickers.map((sticker) => (
            <StickerCard
              key={sticker.id}
              name={sticker.name}
              price={`$${sticker.price}`}
              imageUrl={sticker.image} // Esto toma correctamente la imagen local
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;
