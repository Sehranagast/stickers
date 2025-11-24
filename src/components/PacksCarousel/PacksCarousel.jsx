import React, { useState } from "react";
import "./PacksCarousel.css";

function PacksCarousel() {
  // Datos de ejemplo de packs de stickers
  const packs = [
    {
      id: 1,
      name: "Pack 1 - Stickers Variados",
      image: "/images/Stickers/sticker1.png",
    },
    {
      id: 2,
      name: "Pack 2 - Stickers Animales",
      image: "/images/Stickers/sticker2.png",
    },
    {
      id: 3,
      name: "Pack 3 - Stickers Vintage",
      image: "/images/Stickers/sticker3.png",
    },
    {
      id: 4,
      name: "Pack 4 - Stickers Geek",
      image: "/images/Stickers/sticker4.png",
    },
  ];
  const [currentIndex, setCurrentIndex] = useState(0);

  const showPrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? 0 : prevIndex - 1));
  };
  const showNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === packs.length - 1 ? packs.length - 1 : prevIndex + 1
    );
  };

  const currentPack = packs[currentIndex];

  return (
    <div className="carousel">
      <button
        className="carousel-btn prev"
        onClick={showPrev}
        disabled={currentIndex === 0}
      >
        ❮
      </button>
      <div className="carousel-item">
        <img src={currentPack.image} alt={currentPack.name} />
        <p>{currentPack.name}</p>
      </div>
      <button
        className="carousel-btn next"
        onClick={showNext}
        disabled={currentIndex === packs.length - 1}
      >
        ❯
      </button>
    </div>
  );
}

export default PacksCarousel;
