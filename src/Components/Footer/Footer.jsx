import React from "react";
import "./Footer.scss";


import Soobshenia from '../../assets/svg/soobshenia.svg'
import Zvanok from '../../assets/svg/zvanok.svg'
import Logo from '../../assets/svg/logo-01.svg'


function Footer() {
  return (
    <div className="wrapper">
      <footer className="footer">
        <div className="footer-top">
          <h3>Остались вопросы?</h3>
          <div className="footer-form">
            <input type="text" placeholder="Иванов Иван Иванович" />
            <input type="tel" placeholder="+7 (___) ___-__-__" />
            <p className="footer-agree">
              Нажимая на кнопку, вы соглашаетесь <br /> на обработку{" "}
              <a href="#">персональных данных</a>
            </p>
            <button>ЗАДАТЬ ВОПРОС</button>
          </div>

        </div>

        <div className="footer-bottom">
          <div className="footer-left">
            <img src={Logo} alt="" />
            <h4>Аптека.онлайн</h4>
            <p>Ваша онлайн аптека</p>


            <p className="new-p">Все права защищены и <br /> охраняются законом</p>
          </div>
          <div>
            <ul>
              <li>- О компании</li>
              <li>- Доставка</li>
              <li>- Самовывоз из аптек</li>
              <li>- Филиалы</li>
              <li>- Юридическим лицам</li>
              <li>- Лицензия</li>
            </ul>
          </div>

          <div className="footer-center">
            <ul>
              <li>-  Обратная связь</li>
              <li>- Реклама на сайте</li>
              <li>- Франшиза</li>
              <li>- Вакансии</li>
              <li>- Политика конфиденциальности</li>
              <li>- Пользовательское соглашение</li>
            </ul>
          </div>
          <div className="footer-wer">
            <div className="footer-won">
              <img className="image-01" src={Soobshenia} alt="" />
              <p><strong>INFO@RESTOLL.RU</strong></p>
              <p>8-800-777-22-33<br />Круглосуточно</p>
            </div>
            <div>
              <img className="image-02" src={Zvanok} alt="" />
              <p>8-800-777-22-33 <br />Круглосуточно</p>
            </div>

          </div>

          <div className="footer-right">



            <div className="social-icons">
            </div>
          </div>
        </div>
      </footer>
    </div>

  );
}

export default Footer;


