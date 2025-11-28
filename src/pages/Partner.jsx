import React from 'react'
import "./Partner.scss"


import OtpBank from '../assets/svg/otpbank.svg'
import BnpBank from '../assets/svg/bnpBank.svg' 
import Qiwi from '../assets/svg/qiwi.svg'
import Rayfayzen from '../assets/svg/rayfayzen.svg'
import PayPal from '../assets/svg/PayPal.svg'
import MtcBank from '../assets/svg/mtcBank.svg'
import Ziraat from '../assets/svg/ziraat.svg'
import Vostochnyi from '../assets/svg/vostochnyi.svg'
import Vtb from '../assets/svg/vtb.svg'
import SevergazBank from '../assets/svg/severgazBank.svg'
import Money from '../assets/svg/money.svg'
import Vbpp from '../assets/svg/vbpp.svg'
import Company from './Company'

function Partner() {

  const partners = [
    { src: OtpBank, alt: "OTP Bank", href: "https://www.otpbank.ru" },
    { src: BnpBank, alt: "BNP Bank", href: "https://group.bnpparibas/" },
    { src: Qiwi, alt: "Qiwi", href: "https://qiwi.com/" },
    { src: Rayfayzen, alt: "Raiffeisen Bank", href: "https://www.raiffeisen.ru/" },
    { src: PayPal, alt: "PayPal", href: "https://www.paypal.com/" },
    { src: MtcBank, alt: "MTC Bank", href: "https://www.mtsbank.ru/" },
    { src: Ziraat, alt: "Ziraat Bank", href: "https://www.ziraatbank.com.tr/" },
    { src: Vostochnyi, alt: "Vostochnyi Bank", href: "https://www.vostbank.ru/" },
    { src: Vtb, alt: "VTB Bank", href: "https://www.vtb.ru/" },
    { src: SevergazBank, alt: "Severgaz Bank", href: "https://www.severgazbank.ru/" },
    { src: Money, alt: "Yandex Money", href: "https://money.yandex.ru/" },
    { src: Vbpp, alt: "VBPP", href: "https://www.vbpp.ru/" },
  ];

  return (
    <div className='partner-section'>
      <div className='partner-header'>
        <h1 className='partner-title'>Наши партнеры</h1>
        <div className='partner-nav'>
          <button className='nav-btn left-arrow'>&lt;</button>
          <button className='nav-btn right-arrow'>&gt;</button>
        </div>
      </div>
      
      <div className='bank-grid'>
        {partners.map((partner, index) => (
          <a 
            key={index} 
            href={partner.href} 
            target="_blank" 
            rel="noopener noreferrer"
            className='partner-link'
          >
           
            <img 
              src={partner.src} 
              alt={partner.alt} 
              className='partner-logo'
            />
          </a>
        ))}
      </div>
  
     <Company/>
    </div>
  )
}

export default Partner

