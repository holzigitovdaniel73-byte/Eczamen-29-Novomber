import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { getProduct } from '../redux/Product/productSlise';
import { useEffect } from 'react';
import "./LetterPage.scss"
import { Link } from 'react-router-dom';

import Jyldyz from '../assets/svg/jyldyz.svg'
import Zvezda from '../assets/svg/zvezda.svg'
import Cnopca from '../assets/svg/cnopca.svg'


function LetterPage() {
  const { symbol, num } = useParams();
  const value = (symbol || num || "").toLowerCase();
  const dispatch = useDispatch()
  const { list, loading, error } = useSelector((state) => state.product);
  useEffect(() => {
    dispatch(getProduct())
  }, [])
  const filteredItems = list.filter(item =>
    item.name?.toLowerCase().startsWith(value)
  );

  return (
    <div className='wrapper' style={{ textAlign: 'center', marginTop: '50px' }}>

      <h1>Выбранный символ: {value}</h1> <br />
      <br /><br />

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {
          filteredItems.length === 0 ? "Такого лекарства нет " :
            filteredItems.map((item) => (

              <div key={item.id} className='new-scidki'>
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
                  <Link to={"/corzina"}><img className='cnopca' src={Cnopca} alt="" /></Link>
                </div>
              </div>
            ))
        }
      </div>
    </div>
  );
}

export default LetterPage;

