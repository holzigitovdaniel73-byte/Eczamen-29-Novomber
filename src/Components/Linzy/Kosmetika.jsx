import React from 'react';
import './Kosmetika.scss'

function Kosmetika() {
  return (
    <>
      <div className='wrapper'>
        <header>
          <div className="container">
            <h1>Линзалар дүйнөсү</h1>
            <nav>
              <ul>
                <li><a href="#home">Башкы бет</a></li>
                <li><a href="#about">Биз жөнүндө</a></li>
                <li><a href="#products">Линзалар</a></li>
                <li><a href="#contact">Байланыш</a></li>
              </ul>
            </nav>
          </div>
        </header>

        <section id="home" className="hero">
          <div className="container">
            <h2>Сиздин көрүүңүздү жакшыртыңыз</h2>
            <p>Жогорку сапаттагы линзалар жана көз караныс чечимдери.</p>
            <a href="#products" className="btn">Линзаларды караңыз</a>
          </div>
        </section>

        <section id="about" className="about">
          <div className="container">
            <h2>Биз жөнүндө</h2>
            <p>Биз линзалар жана көзгө кам көрүүчү буюмдарды сунуштайбыз. Биздин максат — сиздин көрүүңүздү жакшыртуу жана көз саламаттыгына кам көрүү.</p>
          </div>
        </section>

        <section id="products" className="products">
          <div className="container">
            <h2>Биздин линзалар</h2>
            <div className="product-grid">
              <div className="product-card">
                <img src="https://th.bing.com/th/id/R.5a994652133b1c5555601bc3f10b20e3?rik=xRKXSrHs9nDiWw&pid=ImgRaw&r=0" alt="Контакт линза" />
                <h3>Контакт линзалар</h3>
                <p>Күнүмдүк колдонуу үчүн коопсуз жана ыңгайлуу.</p>
              </div>
              <div className="product-card">
                <img src="https://tse4.mm.bing.net/th/id/OIP.i1K0GFfaMUSAaYhi8vr11AHaE8?rs=1&pid=ImgDetMain&o=7&rm=3" alt="Түс линзалары" />
                <h3>Түс линзалары</h3>
                <p>Көзүңүзгө кооздук кошуп, көрүнүштү өзгөртөт.</p>
              </div>
              <div className="product-card">
                <img src="https://cdn.globalso.com/convox-optical/lens3-300x300.jpg" alt="Көзгө кам көрүүчү линзалар" />
                <h3>Көзгө кам көрүүчү линзалар</h3>
                <p>Көздүн саламаттыгын сактоо үчүн атайын линзалар.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="container">
            <h2>Байланыш</h2>
            <form>
              <input type="text" placeholder="Атыңыз" required />
              <input type="email" placeholder="Электрондук почта" required />
              <textarea placeholder="Суранычыңыз" required></textarea>
              <button type="submit">Жөнөтүү</button>
            </form>
          </div>
        </section>
      </div>

    </>
  );
}

export default Kosmetika;

