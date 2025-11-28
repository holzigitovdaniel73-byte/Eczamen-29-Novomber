import React, { useState } from "react";
import './Kichechnik.scss'

function Kishechnik() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Данные регистрации:", formData);
    alert(`Спасибо, ${formData.name}! Вы успешно зарегистрировались.`);
    setFormData({ name: "", email: "", password: "" });
  };

  return (
    <div className="site">
      <header>
        <div className="brand">
          <div className="logo"></div>
          <div>
            <div style={{ fontWeight: 700 }}>Мама и Ребенок</div>
            <div style={{ fontSize: 13, color: "var(--muted)" }}>
              Здоровая семья — счастливые дети
            </div>
          </div>
        </div>

        <nav>
          <a href="#about">О нас</a>
          <a href="#services">Услуги</a>
          <a href="#resources">Ресурсы</a>
          <a className="btn" href="#contact">
            Отправить
          </a>
        </nav>
      </header>

      {/* HERO */}
      <div className="hero">
        <div className="hero-card">
          <h1>
            От ежедневных советов до медицинской и эмоциональной поддержки
          </h1>
          <p>
            Этот сайт предназначен для новых родителей, будущих мам и всех, кто
            интересуется развитием детей, предоставляя высококачественную информацию.
          </p>

          <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMp9sMYBak3xDDdtmvaVCPORWjzLe8zkbPESB8CeiGbWVDx6qkrTYpY3E1vxS5mOzgD-o&usqp=CAU" 
            alt="Мама с ребенком" 
            className="hero-image" 
          />
            <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpuSeggFHOfjRb_wYxGonXLt0YSN-FgrtE6JJdLZOt-s3uaH7pN6z0ufMAF8NLVuf2Isw&usqp=CAU" 
            alt="Мама с ребенком" 
            className="hero-image" 
          />

          <div className="stats" style={{ marginTop: 12 }}>
            <div className="stat">
              <span style={{ color: "var(--muted)" }}>Статьи</span>
              <strong>120+</strong>
            </div>
            <div className="stat">
              <span style={{ color: "var(--muted)" }}>Советы</span>
              <strong>250+</strong>
            </div>
            <div className="stat">
              <span style={{ color: "var(--muted)" }}>Эксперты</span>
              <strong>15</strong>
            </div>
          </div>

          <div style={{ marginTop: 18, display: "flex", gap: 12 }}>
            <a className="btn" href="#resources">
              Ресурсы
            </a>
            <a
              href="#about"
              style={{
                padding: "10px 14px",
                borderRadius: 10,
                background: "#fff",
                border: "1px solid #eef2ff",
                textDecoration: "none",
              }}
            >
              О нас
            </a>
          </div>
        </div>
      </div>

      {/* About + Services */}
      <section className="grid two" id="about">
        <div>
          <div className="hero-card">
            <h2>О нас</h2>
            <p>
              Наша цель — поддерживать физическое и эмоциональное здоровье мам и
              детей. На сайте вы найдете контент из надежных источников, советы
              педиатров и перинатальных психологов.
            </p>

            <img 
              src="https://vestisemey.kz/wp-content/uploads/2022/06/20180617030304.jpg" 
              alt="Мама с ребенком" 
              style={{ width: "100%", borderRadius: "12px", marginTop: "12px" }} 
            />

            <h3 style={{ marginTop: 14 }}>Наши основные направления</h3>
            <ul style={{ color: "var(--muted)", lineHeight: 1.8 }}>
              <li>Антенатальная и постнатальная забота</li>
              <li>Питание и рацион детей</li>
              <li>Психологическая поддержка и родительские навыки</li>
              <li>Развивающие игровые программы</li>
            </ul>
          </div>
        </div>

        <div style={{ marginTop: 12 }}>
          <section id="services">
            <h3 style={{ margin: "12px 0" }}>Услуги</h3>
            <div className="services">
              <div className="service">
                <img src="https://uteka.ru/media/512/202509/2_7574.jpg" alt="Медицинские советы" />
                <h3>Медицинские советы</h3>
                <p>
                  Рекомендации педиатров, график вакцинации и полезная информация
                  о здоровье.
                </p>
              </div>

              <div className="service">
                <img style={{width:"500px"}} src="https://4brain.ru/blog/wp-content/uploads/2020/08/okazanie-pervoj-psihologicheskoj-pomoschi.png" alt="Психологическая помощь" />
                <h3>Психологическая помощь</h3>
                <p>Понимание эмоций детей и практические методы для родителей.</p>
              </div>

              <div className="service">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJkQwUfh3IHoolWId7KpeRxDe7o63ZMlQUNw&s" alt="Ресурсы и материалы" />
                <h3>Ресурсы и материалы</h3>
                <p>
                  Шаблоны, чек-листы, примеры питания и идеи для игр.
                </p>
              </div>
            </div>
          </section>
        </div>
      </section>

      {/* Registration Form */}
      <section className="registration" id="contact">
        <div className="hero-card">
          <h2>Регистрация</h2>
          <p>С помощью этой формы вы можете зарегистрироваться на нашей платформе.</p>

          <img 
            src="https://cdn-icons-png.flaticon.com/512/4375/4375391.png" 
            alt="Регистрация" 
            style={{ width: "50px", borderRadius: 12, marginBottom: 16 }} 
          />

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Имя</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Введите ваше имя"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@mail.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Пароль</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Придумайте надежный пароль"
                required
              />
            </div>

            <button type="submit" className="btn">
              Зарегистрироваться
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Kishechnik;


