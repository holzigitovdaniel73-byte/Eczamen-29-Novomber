import React from "react";
import { Link } from "react-router-dom";   // ← МЫНА МЫНА КАҢГЫ БОЛУП ЖАТКАН ИМПОРТ
import "./Spasibo.scss";

function Spasibo() {
  return (
    <div className="spasibo-wrapper">
      <div className="spasibo-box">
        <h1>Спасибо за отзыв! ❤️</h1>
        <p>Ваше мнение очень важно для нас.</p>

        <Link to="/" className="back-btn">
          Вернуться назад
        </Link>
      </div>
    </div>
  );
}

export default Spasibo;

