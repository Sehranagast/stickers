import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import StickerCard from "../../components/StickerCard/StickerCard";
import stickers from "../../data/stickers";

const Home = () => {
  const destacados = stickers.slice(0, 3); // usa los primeros 3

  return (
    <div className="home">
      <div className="home-hero">
        <div className="home-hero-content">
          <h1>Bienvenidos a StickerShop</h1>
          <p>Los mejores stickers para personalizar lo que vos quieras</p>
          <Link to="/shop" className="home-hero-button">
            Ver tienda
          </Link>
        </div>
      </div>

      <div className="home-featured">
        <div className="home-featured-content">
          <h2>Stickers Destacados</h2>
          <div className="home-featured-grid">
            {destacados.map((sticker) => (
              <StickerCard
                key={sticker.id}
                name={sticker.name}
                price={`$${sticker.price}`}
                imageUrl={sticker.image}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
