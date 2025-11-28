import React, { useState } from 'react'
import './Header.scss'
import { Link } from 'react-router-dom'

import Sidebar from '../../pages/Sidebar'

import Slujeb from '../../assets/svg/slujeb.svg'
import Iconka from '../../assets/svg/iconka.svg'
// import Laike from '../../assets/svg/laike.svg'
import Logo from '../../assets/svg/logo.svg'
import Lichnyi from '../../assets/svg/lichnyi.svg'
import Wk from '../../assets/svg/wk.svg'
import Instagram from '../../assets/svg/instagram.svg'
import Youtube from '../../assets/svg/yotube.svg'
import Lekarstva from '../../assets/svg/lekarstv.svg'
import Vitamin from '../../assets/svg/vitamin.svg'
import Krasota from '../../assets/svg/krasota.svg'
import Gigiena from '../../assets/svg/gigiena.svg'
import Linzy from '../../assets/svg/linzy.svg'
import Deti from '../../assets/svg/deti.svg'
import Medtovary from '../../assets/svg/medtovary.svg'
import Zootovary from '../../assets/svg/zootovary.svg'
import Medtehnika from '../../assets/svg/medtehnika.svg'
// import Poisk from '../../assets/svg/poisk.svg'
import Magazin from '../../assets/svg/magazin.svg'



function Header() {

  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <div className="wrapper wrapper-header">

      {/* Верхняя линия */}
      <div className="new-header">
        <div className="new-select">
          <img src={Iconka} alt="" />
          <select>
            <option value="">Москва и область</option>
            <option value="">Амурская область</option>
            <option value="">Белгородская область</option>
          </select>

          {/* Служебные страницы — басканда sidebar ачылат */}
          <div
            className="new-select"
            onClick={() => setOpenSidebar(true)}
            style={{ cursor: "pointer" }}
          >
            <img className='slujeb' src={Slujeb} alt="" />
            <p>Служебные страницы</p>
          </div>
        </div>

        <div className="right-header">
          <Link to={"/lichny"}><p>Личный кабинет</p></Link>
          <img src={Lichnyi} alt="" />
        </div>
      </div>

      {/* Sidebar */}
      <Sidebar open={openSidebar} onClose={() => setOpenSidebar(false)} />


      {/* Ортоңку бөлүк */}
      <div className="middle-header">
        <div className="logo-part">
          <img src={Logo} alt="Logo" />
          <div>
            <h3>Аптека.онлайн</h3>
            <p>Ваша онлайн аптека</p>
          </div>
        </div>

        <div className='new-sait'>
          <div className='new-logo'>
            <a href="https://vk.com/medicinshering" target="_blank" rel="noopener noreferrer">
              <img src={Wk} alt="VK" />
            </a>

            <a href="https://www.instagram.com/green_herb_kg/" target="_blank" rel="noopener noreferrer">
              <img src={Instagram} alt="Instagram" />
            </a>

            <a href="https://www.youtube.com/watch?v=3f0zeL5hNDw" target="_blank" rel="noopener noreferrer">
              <img src={Youtube} alt="YouTube" />
            </a>
          </div>
        </div>

        <div className="contact-part">
          <div className='new-contact'>
            <div className="email">
              <div>
                <p>DR.TURABEKOV</p>
                <a href="https://www.instagram.com/dr.turabekov/" target="_blank" rel="noopener noreferrer"><span>Напишите нам</span></a>
              </div>
            </div>

            <div className="phones">
              <div className='new-phones'>
                <div>
                  <p>8-800-777-22-33</p>
                  <a href="https://wa.me/770328963" target="_blank" rel="noopener noreferrer"><span>Круглосуточно</span></a>
                </div>
                <div className='new-phone'>
                  <p>8 (495) 223-34-03</p>
                  <a href="https://bimed.kg/" target="_blank" rel="noopener noreferrer"><span>Интернет-аптека</span></a>
                </div>
              </div>
            </div>
          </div>

          <div className="btns">
            <button
              className="call-btn"
              onClick={() => window.open("https://wa.me/770328963", "_blank")}
            >
              ЗАКАЗАТЬ ЗВАНОК
            </button>

            <Link to={"/corzina"}>
              <img src={Magazin} alt="" />
            </Link>
          </div>
        </div>
      </div>


     
       <div className="bottom-header">
        <ul>
          <img src={Lekarstva} alt="" />
          <Link to="/akcii"><li>ЛЕКАРСТВА</li></Link>

          <img src={Vitamin} alt="" />
          <Link to="/skidki"><li>ВИТАМИНЫ И БАД</li></Link>

          <img src={Krasota} alt="" />
          <Link to="/covid"><li>КРАСОТА</li></Link>

          <img src={Gigiena} alt="" />
          <Link to="/allergiya"><li>ГИГИЕНА</li></Link>

          <img src={Linzy} alt="" />
          <Link to="/kosmetika"><li>ЛИНЗЫ</li></Link>
          

          <img src={Deti} alt="" />
          <Link to="/kishechnik"><li>МАТЬ И ДИТЯ</li></Link>

          <img src={Medtovary} alt="" />
          <Link to="/molochnica"><li>МЕДТОВАРЫ</li></Link>

          <img src={Zootovary} alt="" />
          <Link to="/sustavy"><li>ЗООТОВАРЫ</li></Link>

          <img src={Medtehnika} alt="" />
          <Link to="/more"><li>МЕДТЕХНИКА</li></Link>
        </ul>
      </div>

    </div>
  );
}

export default Header;


