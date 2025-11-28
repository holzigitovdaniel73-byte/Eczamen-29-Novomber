import React from 'react'
import "./BazaZnany.scss"
import { Link } from 'react-router-dom'

import Lecarstva from '../assets/svg/lecarstva.svg'
import Vitaminy from '../assets/svg/vitaminy.svg'
import Mat from '../assets/svg/mati.svg'
import Crasota from '../assets/svg/crasota.svg'
import Medtovar from '../assets/svg/medtovar.svg'
import Lizny from '../assets/svg/lizny.svg'
import Gigiena from '../assets/svg/gigien.svg'
import Zootovary from '../assets/svg/zortovar.svg'
import MedTehnica from '../assets/svg/tehnica.svg'
import BlogZdorovy from './BlogZdorovy'

function BazaZnany() {
    return (
        <div className='wrapper'>
            <div className='new-baza'>
                {/* 1-ТИЛКЕ: Лекарства */}
                <div className='new-znany'>
                    <img src={Lecarstva} alt="" />
                    <Link to={"/akcii"}><h1>Лекарства</h1></Link>

                    <Link to={"/akcii"}><p> - Акушерство, гинекология</p></Link>
                    <Link to={"/akcii"}><p> - Аллергия</p></Link>
                    <Link to={"/akcii"}><p> - Анестезия, реанимация</p></Link>
                    <Link to={"/akcii"}><p> - Антибиотики</p></Link>
                    <Link to={"/akcii"}><p> - Болезни крови</p></Link>
                    <Link to={"/akcii"}><p> - Боль, температура</p></Link>
                    <Link to={"/akcii"}><p> - Геморрой</p></Link>
                    <Link to={"/akcii"}><p> - Глаза</p></Link>
                    <Link to={"/akcii"}><p> - Глисты, вши, чесотка</p></Link>
                    <Link to={"/akcii"}><p> - Гомеопатия</p></Link>
                    <Link to={"/akcii"}><p> - Диабет</p></Link>
                    <Link to={"/akcii"}><p> - Диагностические средства</p></Link>
                    <Link to={"/akcii"}><p> - Дыхательная система</p></Link>
                    <Link to={"/akcii"}><p> - Желудок, кишечник, печень</p></Link>
                    <Link to={"/akcii"}><p> - Зубы и рот</p></Link>
                    <Link to={"/akcii"}><p> - Иммунная система</p></Link>
                    <Link to={"/akcii"}><p> - Кожа</p></Link>
                    <Link to={"/akcii"}><p> - Мочеполовая система</p></Link>
                    <Link to={"/akcii"}><p> - Нарушения обмена веществ</p></Link>
                    <Link to={"/akcii"}><p> - Неврология, психиатрия</p></Link>
                    <Link to={"/akcii"}><p> - Обеззараживающие средства</p></Link>
                    <Link to={"/akcii"}><p> - Онкология</p></Link>
                    <Link to={"/akcii"}><p> - Отравления</p></Link>
                    <Link to={"/akcii"}><p> - Питательные смеси</p></Link>
                    <Link to={"/akcii"}><p> - Противовирусные средства</p></Link>
                    <Link to={"/akcii"}><p> - Противогрибковые средства</p></Link>
                    <Link to={"/akcii"}><p> - Разное</p></Link>
                    <span>  Все категории</span>
                </div>
                
                {/* 2-ТИЛКЕ: Витамины, Мать и дитя, Гигиена, Зоотовары, Медтехника (Жаңы топ) */}
                <div>
                    <div className='vitamin'>
                        <img src={Vitaminy} alt="" />
                        <Link to={"/skidki"}><h1>Витамины и БАД</h1></Link>

                        <Link to={"/skidki"}><p>- Аминокислоты</p></Link>
                        <Link to={"/skidki"}><p>- L-карнитин</p></Link>
                        <Link to={"/skidki"}><p>- Антиоксиданты</p></Link>
                        <Link to={"/skidki"}><p>- БАД для зрения</p></Link>
                        <Link to={"/skidki"}><p>- Поливитамины</p></Link>
                        <Link to={"/skidki"}><p>- БАД вредные привычки</p></Link>
                        <Link to={"/skidki"}><p>- БАД для коррекции веса</p></Link>
                        <Link to={"/skidki"}><p>- БАД при диабете</p></Link>
                        <Link to={"/skidki"}><p>- БАД при климаксе</p></Link>
                        <Link to={"/skidki"}><p>- БАД при простуде</p></Link>
                        <Link to={"/skidki"}><p>- БАД седативные</p></Link>
                        <Link to={"/skidki"}><p>- Витамины и минералы</p></Link>
                        <Link to={"/skidki"}><p>- Витамины для беременных и кормящих</p></Link>
                        <Link to={"/skidki"}><p>- БАД при диабете</p></Link>
                        <Link to={"/skidki"}><p>- БАД при климаксе</p></Link>
                        <Link to={"/skidki"}><p>- БАД при простуде</p></Link>
                        <span>Все категории</span>
                    </div>
                    <div className='bad'>
                        <img src={Mat} alt="" />
                       <Link to={"/kishechnik"}><h1>Мать и дитя</h1></Link> 
                        <Link to={"/kishechnik"}><p> - Стеклянные перегородки для дома</p></Link>
                        <Link to={"/kishechnik"}><p>- Стеклянные перегородки для офиса</p></Link>
                        <Link to={"/kishechnik"}><p>- Стеклянные перегородки</p></Link>
                        <Link to={"/kishechnik"}><p>- Декоративные перегородки</p></Link>
                        <Link to={"/kishechnik"}><p>- Противопожарные перегородки</p></Link>
                        <span>Все категории</span>
                    </div>

                    {/* ГИГИЕНА (Жаңы кошулган) */}
                    <div className='gigiena'>
                        <img src={Gigiena} alt="" />
                       <Link to={"/allergiya"}><h1>Гигиена</h1></Link> 
                        <Link to={"/allergiya"}><p> - Стеклянные перегородки для дома</p></Link>
                        <Link to={"/allergiya"}><p>- Стеклянные перегородки для офиса</p></Link>
                        <Link to={"/allergiya"}><p>- Стеклянные перегородки</p></Link>
                        <Link to={"/allergiya"}><p>- Декоративные перегородки</p></Link>
                        <Link to={"/allergiya"}><p>- Противопожарные перегородки</p></Link>
                        <span>Все категории</span>
                    </div>

                    {/* ЗООТОВАРЫ (Жаңы кошулган) */}
                    <div className='zootovary'>
                        <img src={Zootovary} alt="" />
                        <Link to={"/sustavy"}><h1>Зоотовары</h1></Link>
                         <Link to={"/sustavy"}><p> - Стеклянные перегородки для дома</p></Link>
                         <Link to={"/sustavy"}><p>- Стеклянные перегородки для офиса</p></Link>
                         <Link to={"/sustavy"}><p>- Стеклянные перегородки</p></Link>
                         <Link to={"/sustavy"}><p>- Декоративные перегородки</p></Link>
                         <Link to={"/sustavy"}><p>- Противопожарные перегородки</p></Link>
                        <span>Все категории</span>
                    </div>

                    {/* МЕДТЕХНИКА (Жаңы кошулган) */}
                    <div className='medtehnica'>
                        <img src={MedTehnica} alt="" />
                        <Link to={"/more"}><h1>Медтехника</h1></Link>
                        <Link to={"/more"}><p> - Стеклянные перегородки для дома</p></Link>
                        <Link to={"/more"}><p>- Стеклянные перегородки для офиса</p></Link>
                        <Link to={"/more"}><p>- Стеклянные перегородки</p></Link>
                        <Link to={"/more"}><p>- Декоративные перегородки</p></Link>
                        <Link to={"/more"}><p>- Противопожарные перегородки</p></Link>
                        <span>Все категории</span>
                    </div>
                </div>

                {/* 3-ТИЛКЕ: Красота, Медтовары, Лизны */}
                <div className='new-crasota'>
                    <div className='medtovary'>
                        <img src={Crasota} alt="" />
                        <Link to={"/covid"}><h1>Красота</h1></Link>
                        <Link to={"/covid"}><p> - Стеклянные перегородки для дома</p></Link>
                        <Link to={"/covid"}><p>- Стеклянные перегородки для офиса</p></Link>
                        <Link to={"/covid"}><p>- Стеклянные перегородки</p></Link>
                        <Link to={"/covid"}><p>- Декоративные перегородки</p></Link>
                        <Link to={"/covid"}><p>- Противопожарные перегородки</p></Link>
                        <span>Все категории</span>
                    </div>

                    <div className='lizny'>
                        <img src={Medtovar} alt="" />
                        <Link to={"/molochnica"}><h1>Медтовары</h1></Link>
                        <Link to={"/molochnica"}><p> - Стеклянные перегородки для дома</p></Link>
                        <Link to={"/molochnica"}><p>- Стеклянные перегородки для офиса</p></Link>
                        <Link to={"/molochnica"}><p>- Стеклянные перегородки</p></Link>
                        <Link to={"/molochnica"}><p>- Декоративные перегородки</p></Link>
                        <Link to={"/molochnica"}><p>- Противопожарные перегородки</p></Link>
                        <span>Все категории</span>
                    </div>

                    <div className='new-linzy'>
                        <img src={Lizny} alt="" />
                        <Link to={"/kosmetika"}><h1>Лизны</h1></Link>
                        <Link to={"/kosmetika"}><p> - Стеклянные перегородки для дома</p></Link>
                        <Link to={"/kosmetika"}><p>- Стеклянные перегородки для офиса</p></Link> 
                         <Link to={"/kosmetika"}><p>- Стеклянные перегородки</p></Link>
                        <Link to={"/kosmetika"}><p>- Декоративные перегородки</p></Link> 
                        <Link to={"/kosmetika"}><p>- Противопожарные перегородки</p></Link> 
                        <span>Все категории</span>
                    </div>

                </div>
                
             
            </div>
            <br /><br />
            <BlogZdorovy />
        </div>
    )
}

export default BazaZnany