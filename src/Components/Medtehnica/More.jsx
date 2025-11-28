import React from 'react'
import './More.scss'

function More() {
  return (
    <div className='wrapper'>
      <header>
        <div className="container">
          <h1>🏥 Медтехника Дүйнөсү</h1>
          <nav>
            <ul>
              <li><a href="#home">Башкы бет</a></li>
              <li><a href="#products">Продукттар</a></li>
              <li><a href="#contact">Байланыш</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <section id="home" className="hero">
        <div className="container">
          <h2>Жогорку сапаттагы медициналык жабдуулар</h2>
          <p>Сиздин ден-соолугуңуз — биздин биринчи приоритет!</p>
        </div>
      </section>

      <section id="products">
        <div className="container">
          <h2>Продукттар</h2>
          <div className="products-grid">
            {/* Товарлар */}
            <div className="product">
              <img src="https://farmamir.kg/upload/iblock/083/do3us4uc3ykoxwtv3j92rlhivsym3cnw.jpeg" alt="Термометр" />
              <h3>Термометр</h3>
              <p>Жогорку сапаттагы дене табын өлчөөчү.</p>
            </div>
            <div className="product">
              <img src="https://www.pressol.ru/upload/iblock/42c/12937f.jpeg" alt="Давылсыз шприц" />
              <h3>Давылсыз шприц</h3>
              <p>Комфорттуу жана коопсуз инъекциялар үчүн.</p>
            </div>
            <div className="product">
              <img src="https://www.gadget.kg/upload/catalog/27/item_2671/227334858482616e46b5c15c574c77cf.jpg" alt="Глюкометр" />
              <h3>Глюкометр</h3>
              <p>Кандагы шекер деңгээлин тез текшерүү.</p>
            </div>
            <div className="product">
              <img src="https://www.gadget.kg/upload/catalog/30/item_2957/2ce68c32053183d20bf90e32bfd9f3fe.jpg" alt="Пульсометр" />
              <h3>Пульсометр</h3>
              <p>Кан басымын жана пульсты көзөмөлдөйт.</p>
            </div>
            <div className="product">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpGWtuqp8GOh1HwVjG2xIJoi3bzvV6cfIKVg&s" alt="Инфузиондук насос" />
              <h3>Инфузиондук насос</h3>
              <p>Суюктукту так өлчөп берүүчү аппарат.</p>
            </div>
            <div className="product">
              <img src="https://basket-01.wbbasket.ru/vol23/part2362/2362788/images/big/1.webp" alt="Стерилизатор" />
              <h3>Стерилизатор</h3>
              <p>Медициналык аспаптарды коопсуз стерилизациялоо.</p>
            </div>
            <div className="product">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTahBQ-LjhyOrdn4iZKVfZA32pVNhotVkWYAA&s" alt="Кислород концентратору" />
              <h3>Кислород концентратору</h3>
              <p>Дем алуу кыйынчылыгына жардам берет.</p>
            </div>
            <div className="product">
              <img src="https://www.monitor-ltd.ru/image_for_article/ekg-ot-npp-monitor-1.jpg" alt="ЭКГ аппарат" />
              <h3>ЭКГ аппарат</h3>
              <p>Жүрөктүн иштешин визуалдаштыруу.</p>
            </div>
            <div className="product">
              <img src="https://www.medison.ru/img/scanners/hs50-b1.jpg" alt="УЗИ аппарат" />
              <h3>УЗИ аппарат</h3>
              <p>Жогорку сапаттагы ультраүн аппараты.</p>
            </div>
            <div className="product">
              <img src="https://ecdn6.globalso.com/upload/p/1498/image_product/2024-04/660cd71b432e578763.png" alt="Неонаталдык монитор" />
              <h3>Неонаталдык монитор</h3>
              <p>Бала туулган учурдагы көрсөткүчтөрдү текшерет.</p>
            </div>
            <div className="product">
              <img src="https://zik-a.ru/assets/images/products/418/780wmmos4245pbk7qn1hk55wy4ry39ku.jpg" alt="Дефибриллятор" />
              <h3>Дефибриллятор</h3>
              <p>Жүрөктү тез калыбына келтирүү үчүн.</p>
            </div>
            <div className="product">
              <img src="https://www.medikal.com/images/kan-alma-holderi.jpg" alt="Кан алуу комплекттери" />
              <h3>Кан алуу комплекттери</h3>
              <p>Гигиеналык жана эффективдүү.</p>
            </div>
            <div className="product">
              <img src="https://adamant.kz/content/images/oborudovanie-fizioterapii.jpg" alt="Физиотерапия аппараты" />
              <h3>Физиотерапия аппараты</h3>
              <p>Сезгенүү жана ооруну азайтуу үчүн.</p>
            </div>
            <div className="product">
              <img src="https://ae04.alicdn.com/kf/S80c6554723fc4f5f9976172be5782fccj.jpg_480x480.jpg" alt="Анализатор кан" />
              <h3>Анализатор кан</h3>
              <p>Кандагы элементтерди так өлчөйт.</p>
            </div>
            <div className="product">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTlfNHZtcvmWV3qCch8lhvjDdF5Z7nY55H3Q&s" alt="Массаж креслосу" />
              <h3>Массаж креслосу</h3>
              <p>Дене чарчоосун кетирүүчү аппарат.</p>
            </div>
            <div className="product">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvaMBiW6485Dj9djunY1Run_KpchFBGf2P9w&s" alt="Санитардык сүлгү" />
              <h3>Санитардык сүлгү</h3>
              <p>Гигиена үчүн пайдалуу буюм.</p>
            </div>
            <div className="product">
              <img src="https://www.medikal.org/images/anakategoriler/cerrahi-aletler.jpg" alt="Хирургия аспаптары" />
              <h3>Хирургия аспаптары</h3>
              <p>Операция учурунда колдонулат.</p>
            </div>
            <div className="product">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4AbtraHC6EXzPk-Nx_c5F21mwHGKIGXrYrA&s" alt="Инфракызыл термометр" />
              <h3>Инфракызыл термометр</h3>
              <p>Жылдам жана контактсыз өлчөө.</p>
            </div>
            <div className="product">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiMpOhledYFqoo8MbvIRlaPGXRXAxw6WvhTA&s" alt="Кан басымын өлчөгүч" />
              <h3>Кан басымын өлчөгүч</h3>
              <p>Кан басымын так өлчөөчү.</p>
            </div>
            <div className="product">
              <img src="https://formed.ru/upload/medialibrary/53f/7ux27t9t0zzsf766cau9546nhbuucnzo/Lifepak_CR_Plus_open.jpg" alt="Портатив дефибриллятор" />
              <h3>Портатив дефибриллятор</h3>
              <p>Жолдо же үйдө колдонууга ыңгайлуу.</p>
            </div>
          </div>
        </div>
      </section>
   
    </div>
  )
}

export default More

