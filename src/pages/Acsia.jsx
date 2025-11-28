import React, { useEffect } from 'react'
import "./Acsia.scss"
import { useSelector, useDispatch } from 'react-redux'
import { getProduct } from '../redux/Product/productSlise'
import { Link } from 'react-router-dom'

import Bissiclon from '../assets/svg/bissiclon.svg'
import Cnopca from '../assets/svg/cnopca.svg'
import Jyldyz from '../assets/svg/przvezda.svg'
import Zvezda from '../assets/svg/zvezda.svg'
import Femibion from '../assets/svg/femibion.svg'
import Bifiform from '../assets/svg/bifiform.svg'
import Detragel from '../assets/svg/detragel.svg'
import Geptral from '../assets/svg/geptral.svg'
import MyRabota from './MyRabota'
import { addToCart } from '../redux/Cart/cartSlice'

function Acsia() {
    const dispatch = useDispatch()
    const { list, loading, error } = useSelector((state) => state.product);
    useEffect(() => {
        dispatch(getProduct())
    }, [])



    return (
        <div className='wrapper'>
            <div className='new-acsia'>
                <h1>Акция месяца</h1>
                <br />
                <hr />
                <br /><br />
                <div className='tabletci'>
                    {
                        list.map((item) => (

                            <div className='new-scidki'>
                                <div className='tovar-dni'>
                                    <h6>Товар дня</h6>
                                </div>
                                <img className='bissiclon' src={item.img} alt="" />
                                <p>{item.name}</p>
                                <div className='jyldyz'>
                                    <img src={Jyldyz} alt="" />
                                    <img src={Jyldyz} alt="" />
                                    <img src={Jyldyz} alt="" />
                                    <img src={Jyldyz} alt="" />
                                    <img src={Zvezda} alt="" />
                                </div>

                                <span>Велсон таблетки покрыт. плен. <br />  об. 3 мг, 30 шт.</span>
                                <ul>
                                    <li>Бренд:Lirina</li>
                                    <li>Количество в упаковке:10 шт</li>
                                    <li>Код товара:153249</li>
                                </ul>
                                <h2>41 108 руб.</h2>
                                <h4>49 999 руб.</h4>
                                <div>
                                    <button onClick={() => dispatch(addToCart(item))}>
                                        <img className='cnopca' src={Cnopca} alt="" />
                                    </button>
                                </div>
                            </div>
                        ))
                    }


                </div>

            </div>

            <br /><br />
            <MyRabota />
        </div>
    )
}

export default Acsia
