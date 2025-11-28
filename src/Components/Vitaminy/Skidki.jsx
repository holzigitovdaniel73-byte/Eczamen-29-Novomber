import React, { useState, useMemo } from "react";
import "./Skidki.scss";

function Skidki() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Баары");
  const [modalProduct, setModalProduct] = useState(null);

  const products = [
    { id: 1, name: "Витамин C", category: "Витамины", price: 120, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0jAiHzmSgNh1rSijEdJdB8B716QczFKnF-A&s", info: "Саламаттыкты бекемдейт, иммунитетти күчөтөт." },
    { id: 2, name: "Омега-3", category: "Витамины и Бад", price: 250, img: "https://shop-atlet.ru/wa-data/public/shop/products/92/34/13492/images/13125/13125.440@2x.jpg", info: "Жүрөк жана мээ саламаттыгын колдойт." },
    { id: 3, name: "Витамин D3", category: "Витамины", price: 150, img: "https://neman.kg/images/watermarked/detailed/55/%D0%B2%D0%B8%D1%82%D0%B0%D0%BC%D0%B8%D0%BD_%D0%B43_%D0%B8_%D0%BA2_result.webp", info: "Сөөк ткүлүктөрүн бекемдейт." },
    { id: 4, name: "Протеин порошок", category: "Витамины и Бад", price: 400, img: "https://gorillagym.kg/img/photos/src/gold-standard-100-whey-3.jpg", info: "Бул протеин порошок булчуң өсүүсүнө жардам берет. Рецепт: 1 порция порошок + 250 мл сүт, жакшылап аралаштырыңыз." },
        { id: 11, name: "Аевит", category: "Витамины", price: 80, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv-7Ro8rO6TLIelaTru4suJRD-ccX3fXJQLw" },
    { id: 12, name: "D3 Витамин", category: "Витамины", price: 140, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT750rr12amElbcl4VZTONcKzDfiQMHUbgMjQ" },
    { id: 13, name: "А Витамин", category: "Витамины", price: 140, img: "https://static1.biotus.ua/media/optimization/catalog/product/700/1/8/18-now-00330-1__jpg.webp" },
    { id: 14, name: "С Витамин", category: "Витамины", price: 110, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYz-z4iQyIHjCXoXdIoKw4UrThf8u-C86BsA&s" },
    { id: 15, name: "B12 Витамин", category: "Витамины", price: 120, img: "https://www.labstori.ru/api/v1/media/B12_%D0%B2_%D0%BF%D1%80%D0%BE%D0%B4%D1%83%D0%BA%D1%82%D0%B0%D1%85.800px.jpg" },
    { id: 16, name: "E Витамин", category: "Витамины", price: 100, img: "https://www.mic.by/upload/medialibrary/426/vitamin_e_2.jpg" },
    { id: 17, name: "K2 Витамин", category: "Витамины", price: 130, img: "https://imgs.asna.ru/iblock/36d/36d39438ef530e8addd0d0dff70934d9/0b91ce640e90534963cda4f04f9da9a2.jpg" },
    { id: 18, name: "Комплекс Мультивитаминов", category: "Витамины", price: 150, img: "https://solgar.kg/wp-content/uploads/2022/06/036.png" },
    { id: 19, name: "Магний + B6", category: "Витамины", price: 160, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXiPzxCcSK6wX7Vuc68qTd9DS805ZEU4YVXA&s" },
    { id: 20, name: "Омега-3", category: "Витамины", price: 180, img: "https://static.tildacdn.com/tild6331-6337-4266-a236-613535616139/1.jpg" },
  ];

  const categories = ["Все", "Витамины", "Витамины и Бад"];

  const filteredProducts = useMemo(() => {
    return products.filter(product =>
      (category === "Все" || product.category === category) &&
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, category, products]);

  return (
    <div>
      <div className="app">
        <header>
          <h1>Витамины и Бад</h1>
          <p>Необходимая информация и продукты для поддержания здоровья</p>
        </header>

        <div className="controls">
          <input
            type="text"
            placeholder="Поиск..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="product-list">
          {filteredProducts.map(product => (
            <div
              key={product.id}
              className="product-card"
              onClick={() => setModalProduct(product)}
            >
              <img src={product.img} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.category}</p>
              <p className="price">{product.price} Рубль</p>
            </div>
          ))}
          {filteredProducts.length === 0 && <p>Не найдено...</p>}
        </div>

       
        {modalProduct && (
          <div className="modal-overlay" onClick={() => setModalProduct(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2>{modalProduct.name}</h2>
              <p>{modalProduct.info}</p>
              <button onClick={() => setModalProduct(null)}>Закрыть</button>
            </div>
          </div>
        )}
      </div>
    </div>

  );
}

export default Skidki;


