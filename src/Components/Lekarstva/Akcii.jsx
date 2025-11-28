import React, { useState, useMemo } from "react";
import "./Akcii.scss";

function Akcii() {
  const products = [
    // Лекарства (10)
    { id: 1, name: "Амоксициллин", category: "Лекарства", price: 120, img: "https://www.avva-rus.ru/upload/resize_cache/iblock/947/500_400_1/%D0%90%D0%BC%D0%BE%D0%BA%D1%81%D0%B8%D1%86%D0%B8%D0%BB%D0%BB%D0%B8%D0%BD%20500%D0%BC%D0%B3%20%E2%84%9610.jpg" },
    { id: 2, name: "Супрастин", category: "Лекарства", price: 95, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQz04b-pS1sJngOIgm6t2B7m_v_Ks4reujf2Q" },
    { id: 3, name: "Парацетамол", category: "Лекарства", price: 60, img: "https://images.apteka.ru/original_2af8a349-6b17-4bbf-b1f9-d247fd131eb0.png" },
    { id: 4, name: "Ибупрофен", category: "Лекарства", price: 80, img: "https://neman.kg/images/watermarked/detailed/48/113749_11zon.webp" },
    { id: 5, name: "Цитрамон", category: "Лекарства", price: 25, img: "https://api.aloea.ru/upload/items/img/citramon-p-tab-N20-71284.jpg?v=1732804268" },
    { id: 6, name: "Фурадонин", category: "Лекарства", price: 150, img: "https://imgs.asna.ru/iblock/152/1527aca399b9590bc65ad559040eb80f/70e2e69612fbd33488364a59053581ed.jpg" },
    { id: 7, name: "Цефтриаксон", category: "Лекарства", price: 200, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXrWKf_cPOLpKiNsU5yV8YB-2j2UjNsYe72g&s" },
    { id: 8, name: "Валидол", category: "Лекарства", price: 30, img: "https://www.vidal.ru/upload/products/21933-validol-caps-lumi.jpg" },
    { id: 9, name: "Но-шпа", category: "Лекарства", price: 40, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0lJSTQBeVw7oY4XKtcvnj8VIyRO0VdKIq3g&s" },
    { id: 10, name: "Гексорал", category: "Лекарства", price: 90, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4hy4XtgIn-cOF_4ck6d9i9HDk7R9BrVRSkQ&s" },

    // Витамины (10)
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

    // Напитки (10)
    { id: 21, name: "Ассу суусу", category: "Напитки", price: 70, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWBOWGDZFcVPMoWjPIDUDwJLJy_1acnG0OgQ" },
    { id: 22, name: "Red Bull", category: "Напитки", price: 75, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/12oz_can_of_Red_Bull_energy_drink.png/250px-12oz_can_of_Red_Bull_energy_drink.png" },
    { id: 23, name: "Fanta", category: "Напитки", price: 60, img: "https://basket-15.wbbasket.ru/vol2207/part220796/220796902/images/big/1.webp" },
    { id: 24, name: "Coca-Cola", category: "Напитки", price: 65, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAexFXhnRuUlpHbjWhk-9GaUdz4WgBBWwLmg&s" },
    { id: 25, name: "Sprite", category: "Напитки", price: 55, img: "https://basket-04.wbbasket.ru/vol464/part46431/46431832/images/big/1.webp" },
    { id: 26, name: "Pepsi", category: "Напитки", price: 60, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIJLkTY3TR1VuxhPuvH-DYiB6QGYTlTiOz0w&s" },
    { id: 27, name: "Lipton Ice Tea", category: "Напитки", price: 70, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKMS3yvPpkZT6ZGfhG4_K_JVdNRIU10sg6yg&s" },
    { id: 28, name: "Nestea", category: "Напитки", price: 65, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpbLa_fYlld9niThEPRpqUzqzkWJYXgL44Ng&s" },
    { id: 29, name: "BonAqua", category: "Напитки", price: 50, img: "https://www.coca-cola.com/content/dam/onexp/kz/ru/home-images/brands/bonaqua/bonaqua_brand-section%20desktop.jpg" },
    { id: 30, name: "Adrenaline Rush", category: "Напитки", price: 80, img: "https://dostavka-produktov.ru/image/cache/catalog/products_images/3403204-1000x1000.jpg" }
  ];

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Все");
  const [sort, setSort] = useState("default");

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (category !== "Все") filtered = filtered.filter(p => p.category === category);
    if (search) filtered = filtered.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    if (sort === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);

    return filtered;
  }, [products, search, category, sort]);

  const order = (name) => {
    window.open(`https://wa.me/996770328960?text=Саламатсызбы! Мага "${name}" керек`, "_blank");
  };

  return (
    <div className="wrapper">
      <div className="app">
        <header className="site-header">
          <div className="brand">
            <div className="logo">Л</div>
            <div>
              <h1>Лекарства — Кратко</h1>
              <p className="lead">Необходимые лекарства и информация — в одном месте</p>
            </div>
          </div>

          <div className="controls">
            <input type="text" placeholder="Поиск..." value={search} onChange={(e) => setSearch(e.target.value)} />
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="Все">Все</option>
              <option value="Напитки">Напитки</option>
              <option value="Лекарства">Лекарства</option>
              <option value="Витамины">Витамины</option>
            </select>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="default">Сорт: Древний</option>
              <option value="name">Имя (A–Z)</option>
              <option value="price-asc">Цена ↑</option>
              <option value="price-desc">Цена ↓</option>
            </select>
          </div>
        </header>

        <main className="content">
          <aside className="sidebar">
            <h3>Категории</h3>
            <ul>
              {["Все", "Напитки", "Лекарства", "Витамины"].map((cat) => (
                <li key={cat} className={cat === category ? "active" : ""} onClick={() => setCategory(cat)}>
                  {cat}
                </li>
              ))}
            </ul>

            <div className="contact-card">
              <h4>Байланыш</h4>
              <p>📞 <a href="tel:+996500101600">+996 500 101 600</a></p>
              <p>💬 <a href="https://wa.me/996770328963">WhatsApp</a></p>
            </div>
          </aside>

          <section className="product-grid">
            {filteredProducts.length ? (
              filteredProducts.map((p) => (
                <div key={p.id} className="product-card">
                  <img src={p.img} alt={p.name} className="product-img" />
                  <h4>{p.name}</h4>
                  <p>Категории: {p.category}</p>
                  <p className="price">{p.price} рубль</p>
                  <button className="order-btn" onClick={() => order(p.name)}>Заказать</button>
                </div>
              ))
            ) : (
              <div className="empty">Не найдено...</div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}

export default Akcii;






