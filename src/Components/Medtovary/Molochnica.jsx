  import React from 'react';
  import './Molochnica.scss'

  function Molochnica() {
    const products = [
      { name: "Термометр", desc: "Высококачественный термометр для измерения температуры тела.", img: "https://lalafo.kg/_next/image?url=https%3A%2F%2Fimg5.lalafo.com%2Fi%2Fposters%2Fapi%2Fb5%2Fdb%2F42%2Ftermometry-otlicnogo-kacestva-id-42775434-824151378.jpeg&w=384&q=75" },

      { name: "Дезинфекциялоочу каражат", desc: "Эффективное средство гигиены для рук и лица.", img: "https://www.medikal.com/images/alkolsuz-sivi-dezenfektan.jpg" },

      { name: "Медициналык маска", desc: "Качественная маска, идеально подходит для ежедневной защиты.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKkjOYQRmk-_E24Z04fxlTWJ2htFAYoE7wcw&s" },

      { name: "Стерилдүү бинт", desc: "Стерильный бинт для обработки ран.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLWadwYlR_NvE48u5nShLbWlCk_T7AHZGPYQ&s" },

      { name: "Антисептик", desc: "Средство для уничтожения бактерий на ранах и руках.", img: "https://lalafo.kg/_next/image?url=https%3A%2F%2Fimg5.lalafo.com%2Fi%2Fposters%2Fapi%2Fe2%2Fc7%2F18%2Fantiseptik-dla-ruk-chemi-pharm-chemisept-vir-500ml-s-pompovym-dozatorom-id-75226406-859274078.jpeg&w=384&q=75" },

      { name: "Глюкометр", desc: "Прибор для измерения уровня сахара в крови.", img: "https://www.gadget.kg/upload/catalog/27/item_2671/227334858482616e46b5c15c574c77cf.jpg" },

      { name: "Ингалятор", desc: "Аппарат для помощи дыхательным путям.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeGMt7ZxCKuuouCtb1SLlJi9QVFoNzKrNbvw&s" },
      
      { name: "Фарингоскоп", desc: "Прибор для осмотра горла и рта.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0Qye76CqLLB-5AWAFBLPejOBqGhYY8bvooQ&s" },

      { name: "Стетоскоп", desc: "Медицинский инструмент для прослушивания сердца и легких.", img: "https://littledoctor.medtechpro.ru/netcat_files/424/592/_Stetoskopy_Little_Doctor_LD_Prof_Plus_.jpg" },

      { name: "Капсула витаминдер", desc: "Витамины для поддержания здоровья и иммунитета.", img: "https://static.siberianhealth.com/public/projects/shopen/images/50/_resize/501429_f19a1bf6_fit_300_300.jpg" },

      { name: "Жүрөк таблеткалары", desc: "Лекарства для здоровья сердца.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2gLkh8tIeTZDXTghc3qX5eHVx8OCkD8Z0qQ&s" },

      { name: "Ичке шприцтер", desc: "Стерильные шприцы для инъекций.", img: "https://www.medikal.com/images/siringa.jpg" },

      { name: "Бинт рулону", desc: "Бинт для фиксации и перевязки ран.", img: "https://basket-17.wbbasket.ru/vol2633/part263320/263320082/images/big/1.webp" },

      { name: "Тонометр", desc: "Прибор для измерения давления.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxuHRT1M4JhrjECVJ73Q9GMKOtBGJuG9eaCQ&s" },

      { name: "Окуу таблеткалары", desc: "Эффективные таблетки без побочных эффектов для головной боли.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBbezY01l8-iTBvcVZCAXRKg9QyvLYBYaCoQ&s" },

      { name: "Тамчы көзгө", desc: "Капли для защиты глаз от бактерий и сухости.", img: "https://healthy-food-near-me.com/wp-content/uploads/2022/07/9-best-drops-for-dry-eyes-for-adults.webp" },

      { name: "Антигистамин", desc: "Лекарства против аллергии.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSc5IwU29KOLSjpqccRQGEWNhftMOATZkbBUw&s" },

      { name: "Беткап хирургиялык", desc: "Стерильная хирургическая маска.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrBwB94NuK3Lul-T9cf_uHUFiWRnV8eeMuZw&s" },

      { name: "Стерилдүү кол каптар", desc: "Перчатки для медицинских процедур.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6GQlJdB_X4qfZ6ocQYw_i0Xu9jLwfQc_32g&s" },

      { name: "Кычкылтек концентратору", desc: "Аппарат кислорода для пациентов с затруднением дыхания.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1URf_kLNQOkfQRgnu6syitpNULP5L2T93SA&s" },
    ];

    return (
      <div className='wrapper'>
        <header>
          <div className="container">
            <h1>Мир медтоваров</h1>
            <nav>
              <ul>
                <li><a href="#home">Главная</a></li>
                <li><a href="#products">Продукты</a></li>
                <li><a href="#about">О нас</a></li>
                <li><a href="#contact">Контакты</a></li>
              </ul>
            </nav>
          </div>
        </header>

        <section id="home" className="hero">
          <div className="container">
            <h2>Ваше здоровье — наш приоритет</h2>
            <p>Покупайте высококачественные медицинские товары в нашем онлайн-магазине.</p>
            <a href="#products" className="btn">Посмотреть продукты</a>
          </div>
        </section>

        <section id="products" className="products">
          <div className="container">
            <h2>Популярные медтовары</h2>
            <div className="product-grid">
              {products.map((product, index) => (
                <div className="product-card" key={index}>
                  <img src={product.img} alt={product.name} />
                  <h3>{product.name}</h3>
                  <p>{product.desc}</p>
                  <a href="#" className="btn">Купить</a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="about">
          <div className="container">
            <h2>О нас</h2>
            <p>Мы профессиональная компания, продающая медицинские товары онлайн. Наша цель — поставлять качественную и безопасную продукцию, защищая здоровье наших клиентов.</p>
          </div>
        </section>
      </div>
    );
  }

  export default Molochnica;



