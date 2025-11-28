import React, { useState } from "react";
import "./Catalog.scss";

function Catalog() {
  const categories = [
    "Электроника",
    "Китептер",
    "Кийим-кече",
    "Оюнчуктар",
    "Тамак-аш"
  ];

  // Ар бир категорияга продукттар
  const categoryProducts = {
    "Электроника": [
      { name: "Телефон", description: "Смартфон жаңы модел", image: "https://via.placeholder.com/100" },
      { name: "Ноутбук", description: "Жеңил жана күчтүү", image: "https://via.placeholder.com/100" },
      { name: "Наушник", description: "Сапаттуу үн", image: "https://via.placeholder.com/100" }
    ],
    "Китептер": [
      { name: "Роман", description: "Кызыктуу окуялар", image: "https://via.placeholder.com/100" },
      { name: "Жаңылыктар", description: "Акыркы жаңылыктар", image: "https://via.placeholder.com/100" },
      { name: "Классика", description: "Тарыхый чыгармалар", image: "https://via.placeholder.com/100" }
    ],
    "Кийим-кече": [
      { name: "Көйлектер", description: "Сапаттуу материал", image: "https://via.placeholder.com/100" },
      { name: "Шымдар", description: "Жайлуулук менен", image: "https://via.placeholder.com/100" },
      { name: "Көйлектер", description: "Модалуу стил", image: "https://via.placeholder.com/100" }
    ],
    "Оюнчуктар": [
      { name: "Конструктор", description: "Балдар үчүн", image: "https://via.placeholder.com/100" },
      { name: "Машинка", description: "Жарыштуу дизайн", image: "https://via.placeholder.com/100" },
      { name: "Плюш", description: "Мыкты белек", image: "https://via.placeholder.com/100" }
    ],
    "Тамак-аш": [
      { name: "Шоколад", description: "Датка таттуу", image: "https://via.placeholder.com/100" },
      { name: "Снеки", description: "Жеңил тамак", image: "https://via.placeholder.com/100" },
      { name: "Сүт азыктары", description: "Саламаттыкка пайдалуу", image: "https://via.placeholder.com/100" }
    ]
  };

  const [selectedCategory, setSelectedCategory] = useState(null);

  const closeModal = () => setSelectedCategory(null);

  return (
    <div className="catalog">
      <h2>Каталогго өтүү</h2>
      <ul>
        {categories.map((item, index) => (
          <li key={index} className="catalog-item">
            <button onClick={() => setSelectedCategory(item)}>{item}</button>
          </li>
        ))}
      </ul>

      {selectedCategory && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>{selectedCategory}</h3>
            <div className="products-grid">
              {categoryProducts[selectedCategory].map((product, idx) => (
                <div key={idx} className="product-card">
                  <img src={product.image} alt={product.name} />
                  <h4>{product.name}</h4>
                  <p>{product.description}</p>
                </div>
              ))}
            </div>
            <button className="close-btn" onClick={closeModal}>Жабуу</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Catalog;



