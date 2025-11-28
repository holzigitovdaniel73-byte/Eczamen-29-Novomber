import React from 'react'
import './Home.scss'
import About from './About'

import Pasta from '../assets/svg/pastsa.svg'
import Nivea from '../assets/svg/nivea.svg'
import Strelka from '../assets/svg/strelka.svg'
import Normoven from '../assets/svg/normoven.svg'
import Jyldyz from '../assets/svg/jyldyz.svg'
import Arbidol from '../assets/svg/arbidol.svg'
import Desmoxan from '../assets/svg/desmoxan.svg'
import Banner from '../Components/Banner/Banner'
import { Link } from 'react-router-dom'



function Home() {
  return (
    <div className='wrapper'>
      <Banner />
      <div className='banner-01'>
        <div className='banner-inner'>

          <div className='col left'>
            <div className='new-text'>
              <h1>Oral-b vitality</h1>
              <h5>электрическая зубная <br /> щетка</h5>
              <p className='desc'>
                Клинически доказано, что электрическая зубная
                щетка более эффективно очищает полость рта по
                сравнению с обычной мануальной зубной щеткой.
              </p>
              <div className='new-button'>
                <button className="btn-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="arr-2" viewBox="0 0 24 24">
                    <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path>
                  </svg>
                  <span className="text"><Link to={"/catalog"}>Перейти в каталог</Link></span>
                  <span className="circle"></span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="arr-1" viewBox="0 0 24 24">
                    <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* CENTER column: product image + Nivea card */}
          <div className='col center'>
            <div className='product-wrap'>
              <img className='product-img' src={Pasta} alt="oralb" />
              <div className='new-nivea'>
                <p>Увлажняющий крем для лица</p>
                <h1>Nivea Care</h1>
                <img src={Nivea} alt="nivea" />
                <Link to={"/catalog"}> <button className='catalog-btn'>Перейти в каталог</button></Link>
                <img className='img-00' src={Strelka} alt="arrow" />
              </div>
            </div>
          </div>

          {/* RIGHT column: small list cards */}
          <div className='col right'>
            <div className='small-list'>
              <div className='small-card'>
                <div className='left-thumb'>
                  <img src={Normoven} alt="" />
                </div>
                <div className='content'>
                  <span className='hit'>ХИТ</span>
                  <p className='title'>Нэйчес Баунти Кожа, волосы, ногти, капсулы 60 шт</p>
                  <div className='price-row'>
                    <strong className='price'>244 руб.</strong>
                    <div className='stars'>
                      <img src={Jyldyz} alt="star" />
                      <img src={Jyldyz} alt="star" />
                      <img src={Jyldyz} alt="star" />
                      <img src={Jyldyz} alt="star" />
                      <img src={Jyldyz} alt="star" />
                    </div>
                  </div>
                </div>
              </div>

              <div className='small-card'>
                <div className='left-thumb'>
                  <img src={Arbidol} alt="" />
                </div>
                <div className='content'>
                  <span className='hit'>ХИТ</span>
                  <p className='title'>Арбидол® - препарат от ОРВИ и гриппа, 10 таблеток</p>
                  <div className='price-row'>
                    <strong className='price'>145 руб.</strong>
                    <div className='stars'>
                      <img src={Jyldyz} alt="star" />
                      <img src={Jyldyz} alt="star" />
                      <img src={Jyldyz} alt="star" />
                    </div>
                  </div>
                </div>
              </div>

              <div className='small-card'>
                <div className='left-thumb'>
                  <img src={Desmoxan} alt="" />
                </div>
                <div className='content'>
                  <span className='hit'>ХИТ</span>
                  <p className='title'>Desmoxan - лечение, при бросании курения, 100 таблеток</p>
                  <div className='price-row'>
                    <strong className='price'>444 руб.</strong>
                    <div className='stars'>
                      <img src={Jyldyz} alt="star" />
                      <img src={Jyldyz} alt="star" />
                      <img src={Jyldyz} alt="star" />
                      <img src={Jyldyz} alt="star" />
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
      <About />
    </div>
  )
}

export default Home