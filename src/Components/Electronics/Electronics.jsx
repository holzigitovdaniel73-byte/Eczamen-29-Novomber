import React from "react";
import "./Electronics.scss";

function Electronics() {
  const products = [
    { id: 1, name: "Смартфон", price: "15000 сом" },
    { id: 2, name: "Ноутбук", price: "45000 сом" },
    { id: 3, name: "Наушник", price: "3000 сом" },
    { id: 4, name: "Планшет", price: "20000 сом" },
    { id: 5, name: "Смарт-саат", price: "7000 сом" }
  ];

  return (
    <div className="electronics">
      <h2>Электроника</h2>
      <div className="product-list">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-name">{product.name}</div>
            <div className="product-price">{product.price}</div>
            <button className="buy-btn">Сатып алуу</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Electronics;
