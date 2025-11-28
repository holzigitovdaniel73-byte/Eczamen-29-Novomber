import React from 'react'
import './About.scss'

import Carobka from '../assets/svg/carobka.svg'
import Dastavca from '../assets/svg/dostavca.svg'
import Garantia from '../assets/svg/garantia.svg'
import Capilca from '../assets/svg/capilca.svg'
import Otzyv from '../assets/svg/otzyv.svg'
import Acsia from './Acsia'


function About() {
  return (
    <div className="about">
      <div className="about-item">
        <img src={Carobka} alt="" />
        <span>Ассортимент</span>
        <p>Оборудование, мебель, посуда и инвентарь</p>
      </div>
    
      <div className="about-item">
        <img src={Dastavca} alt="" />
        <span>Быстрая доставка</span>
        <p>В любую точку России быстро</p>
      </div>

      <div className="about-item">
        <img src={Garantia} alt="" />
        <span>Гарантия</span>
        <p>Вся продукция сертифицирована</p>
      </div>

      <div className="about-item">
        <img src={Capilca} alt="" />
        <span>Низкие цены</span>
        <p>Мы стараемся держать самые низкие цены</p>
      </div>

      <div className="about-item">
        <img src={Otzyv} alt="" />
        <span>4349 отзывов</span>
        <p>Мы стараемся держать самые низкие цены</p>
      </div>
      <Acsia/>
    </div>
  )
}

export default About
