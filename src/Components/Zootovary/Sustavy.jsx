import React from 'react'
import './Sustavy.scss'

function Sustavy() {
  const products = [
    { name: "Корм для собак", desc: "Качественный и витаминный корм для собак.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpHBFUq-7KVyghardIPFiXOwEOD2w3kOC9bw&s" },

    { name: "Игрушки для кошек", desc: "Безопасные игрушки для вашего любимого кота.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4h8TxAnZMneT-r7RvIsZ1UlfeiOQ8vp9T1Q&s" },

    { name: "Шампунь", desc: "Мягкий шампунь для кожи и шерсти.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZatCnNfKtzI6Fssl-U96MAiOVX-G-q3-fYQ&s" },

    { name: "Поводок для собак", desc: "Легкий поводок, подходящий для собак.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTl_60IpXEhW5VZfD91kgovPSd7sxRKxt8TFQ&s" },

    { name: "Корм для кошек", desc: "Витаминный корм для ваших любимых кошек.", img: "https://vetloom.co/wp-content/uploads/2025/06/imagenes_producto2F72F7613033736926.webp" },

    { name: "Машинка для стрижки животных", desc: "Легко подстригайте шерсть вашего питомца.", img: "https://cdn.globalso.com/hjbarbers/ZSZ-F35-Hair-Cut-Machine-8.png" },

    { name: "Игрушки", desc: "Безопасные игрушки для активного времяпровождения.", img: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6" },

    { name: "Тёплая лежанка", desc: "Тёплая и мягкая лежанка для вашего питомца.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXAVlpS-k10pcCARh32shoV7F00KuR_QqPHw&s" },

    { name: "Бутылка для воды", desc: "Качественная и лёгкая бутылка для воды.", img: "https://www.wowelo.com/wp-content/uploads/2022/12/The-Pet-Water-Bottle1.webp" },

    { name: "Любимая игрушка", desc: "Аксессуар для любви и заботы о вашем питомце.", img: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6" },
  ]

  return (
    <div className='wrapper'>
      <header>
        <div className="container">
          <div className="logo">🐾 ЗооМаркет</div>
          <nav>
            <ul>
              <li><a href="#home">Главная</a></li>
              <li><a href="#products">Продукты</a></li>
              <li><a href="#contact">Контакты</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <section id="home" className="hero">
        <div className="container">
          <h1>Лучшие товары для домашних животных</h1>
          <p>Найдите качественные и безопасные товары для вашего любимого друга.</p>
          <a href="#products" className="btn">Смотреть продукты</a>
        </div>
      </section>

      <section id="products" className="products">
        <div className="container">
          <h2>Наши продукты</h2>
          <div className="product-grid">
            {products.map((product, index) => (
              <div className="product-card" key={index}>
                <img src={product.img} alt={product.name} />
                <h3>{product.name}</h3>
                <p>{product.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="container">
          <h2>Контакты</h2>
          <form>
            <input type="text" placeholder="Ваше имя" required />
            <input type="email" placeholder="Электронная почта" required />
            <textarea placeholder="Ваш вопрос" required></textarea>
            <button type="submit">Отправить</button>
          </form>
        </div>
      </section>

    </div>
  )
}

export default Sustavy



