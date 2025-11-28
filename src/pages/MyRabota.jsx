import React from 'react'
import "./MyRabota.scss"

import VbTovar from '../assets/svg/vbtovar.svg'
import Number1 from '../assets/svg/number-1.svg'
import Number2 from '../assets/svg/number-2.svg'
import Number3 from '../assets/svg/number-3.svg'
import Number4 from '../assets/svg/number-4.svg'
import Crug from '../assets/svg/crug.svg'
import Apteca from '../assets/svg/apteca.svg'
import Oformit from '../assets/svg/oformit.svg'
import Polucgite from '../assets/svg/poluchite.svg'
import Otsenca from './Otsenca'

function MyRabota() {
    return (
        <div className='wrapper'>
            <div className='new-rabota'>
                <h1>Как мы работаем?</h1>
                <br /><br /><br />

                <div className='new-jumush'>
                    <div className='cac-my-1'>
                        <img src={VbTovar} alt="" />
                        <img className='iconca' src={Number1} alt="" />
                        <img className='iconca' src={Crug} alt="" />
                        <h1>Выберите товар</h1>
                        <p>Воспользуйтесь поиском, чтобы найти <br /> необходимый товар</p>
                    </div>

                    <div className='cac-my-2'>
                        <img src={Apteca} alt="" />
                        <img className='iconca' src={Number2} alt="" />
                        <img className='iconca' src={Crug} alt="" />
                        <h1>Выберите аптеку</h1>
                        <p>Выберите аптеку, из которой вам будет <br /> удобно забрать заказ</p>
                    </div>

                    <div className='cac-my-3'>
                        <img src={Oformit} alt="" />
                        <img className='iconca' src={Number3} alt="" />
                        <img className='iconca' src={Crug} alt="" />
                        <h1>Оформите заказ</h1>
                        <p>Следуйте инструкциям и завершите <br /> оформление заказа</p>
                    </div>

                    <div className='cac-my-4'>
                        <img src={Polucgite} alt="" />
                        <img className='iconca' src={Number4} alt="" />
                        <img className='iconca' src={Crug} alt="" />
                        <h1>Получите заказ</h1>
                        <p>Заберите заказ в ближайшей к Вам <br /> аптеке</p>
                    </div>
                </div>

            </div>
          
            <Otsenca/>
        </div>
    )
}

export default MyRabota
