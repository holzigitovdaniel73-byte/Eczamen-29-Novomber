import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Lichny.scss";

import Detragel from '../assets/svg/detragel.svg';
import Bissiclol from '../assets/svg/bissiclon.svg';
import Femibion from '../assets/svg/femibion.svg';
import Bifiform from '../assets/svg/bifiform.svg';

function Lichny() {
    const [activeTab, setActiveTab] = useState("data");
    const [showItems, setShowItems] = useState(true);
    const [showComment, setShowComment] = useState(false);

    const handleRepeat = () => setShowItems(false);
    const handleReview = () => setShowComment(true);

    useEffect(() => {
        if (activeTab === "orders") {
            setShowItems(true);
            setShowComment(false);
        }
    }, [activeTab]);

    return (
        <div className="wrapper">
            <div className="doni">
                <div className="breadcrumbs">
                    <Link to={"/"}><span>Главная</span></Link>
                    <span className="arrow">››</span>
                    <span>Личный кабинет</span>
                </div>

                <h1 className="title">Личный кабинет</h1>

                <div className="profile-wrapper">

                    <div className="sidebar">
                        <button
                            className={activeTab === "data" ? "active" : ""}
                            onClick={() => setActiveTab("data")}
                        >ЛИЧНЫЕ ДАННЫЕ</button>

                        <button
                            className={activeTab === "orders" ? "active" : ""}
                            onClick={() => setActiveTab("orders")}
                        >ВАШИ ЗАКАЗЫ</button>

                        <button
                            className={activeTab === "feedback" ? "active" : ""}
                            onClick={() => setActiveTab("feedback")}
                        >ОБРАТНАЯ СВЯЗЬ</button>
                    </div>

                   
                    {activeTab === "data" && (
                        <div className="profile-form">
                            <h2>Личный кабинет</h2>
                            <form>
                                <input type="text" placeholder="Укажите фамилию, имя и отчество" required />

                                <div className="date-gender">
                                    <select>
                                        {Array.from({ length: 30 }, (_, i) => (
                                            <option key={i}>{i + 1}</option>
                                        ))}
                                    </select>
                                    <select>
                                        <option>Январь</option>
                                        <option>Февраль</option>
                                        <option>Март</option>
                                        <option>Апрель</option>
                                        <option>Май</option>
                                        <option>Июнь</option>
                                        <option>Июль</option>
                                        <option>Август</option>
                                        <option>Сентябрь</option>
                                        <option>Октябрь</option>
                                        <option>Ноябрь</option>
                                        <option>Декабрь</option>
                                    </select>
                                    <select>
                                        <option>Год</option>
                                        <option>2008</option>
                                        <option>2007</option>
                                        <option>2006</option>
                                        <option>2005</option>
                                        <option>2004</option>
                                        <option>2003</option>
                                        <option>2002</option>
                                        <option>2001</option>
                                        <option>2000</option>
                                        <option>1999</option>
                                    </select>
                                    <select>
                                        <option>Пол</option>
                                        <option>Мужской</option>
                                        <option>Женский</option>
                                    </select>
                                </div>

                                <input type="email" placeholder="Электронная почта" required />
                                <input type="tel" placeholder="Телефон" required />
                                <input type="password" placeholder="Новый пароль" required />
                                <input type="password" placeholder="Подтверждение" required />

                                <button type="submit" className="save-btn">СОХРАНИТЬ</button>
                            </form>
                        </div>
                    )}

                  
                    {activeTab === "orders" && (
                        <div className="new-zakaz">
                            <div className="new-vash">
                                <h1>Ваши заказы</h1>

                                <div className="zakazy">
                                    <div className="ramka">

                                        <div className="data">
                                            <span>16.12.2021</span>
                                            <p>Заказ №:154544516</p>
                                            <h4>Выполнен</h4>
                                        </div>

                                        {showItems && (
                                            <>
                                                <div className="tabletci">
                                                    <div className="otzyv">
                                                        <div className="image"><img src={Detragel} alt="Detragel" /></div>
                                                        <div className="text">
                                                            <p>Велсон таблетки покрыт. плен. об. 3 мг, 30 шт.</p>
                                                            <span>1 товар</span>
                                                        </div>
                                                        <div className="number">
                                                            <h4>41 108 руб.</h4>
                                                            <h6>49 999 руб.</h6>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="tabletci">
                                                    <div className="otzyv">
                                                        <div className="image"><img src={Bissiclol} alt="Bissiclol" /></div>
                                                        <div className="text">
                                                            <p>Велсон таблетки покрыт. плен. об. 3 мг, 30 шт.</p>
                                                            <span>1 товар</span>
                                                        </div>
                                                        <div className="number">
                                                            <h4>41 108 руб.</h4>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="tabletci">
                                                    <div className="otzyv">
                                                        <div className="image"><img src={Femibion} alt="Femibion" /></div>
                                                        <div className="text">
                                                            <p>Велсон таблетки покрыт. плен. об. 3 мг, 30 шт.</p>
                                                            <span>1 товар</span>
                                                        </div>
                                                        <div className="number">
                                                            <h4>41 108 руб.</h4>
                                                            <h6>49 999 руб.</h6>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="tabletci">
                                                    <div className="otzyv">
                                                        <div className="image"><img src={Bifiform} alt="Bifiform" /></div>
                                                        <div className="text">
                                                            <p>Велсон таблетки покрыт. плен. об. 3 мг, 30 шт.</p>
                                                            <span>1 товар</span>
                                                        </div>
                                                        <div className="number">
                                                            <h4>41 108 руб.</h4>
                                                        </div>
                                                    </div>
                                                </div>
                                            </>
                                        )}

                                        {showComment && (
                                            <div className="comment-block" style={{ padding: "20px 40px" }}>
                                                <h3>Оставьте отзыв</h3>
                                                <textarea
                                                    placeholder="Ваш отзыв..."
                                                    style={{
                                                        width: "100%",
                                                        height: "100px",
                                                        padding: "10px",
                                                        borderRadius: "8px",
                                                        border: "1px solid #ccc"
                                                    }}
                                                ></textarea>

                                                <button
                                                    style={{
                                                        marginTop: "15px",
                                                        padding: "12px 30px",
                                                        borderRadius: "10px",
                                                        background: "#2fd3ae",
                                                        color: "#fff",
                                                        border: "none"
                                                    }}
                                                >
                                                    Отправить
                                                </button>
                                            </div>
                                        )}

                                        <div className="new-cnopka">
                                            <div className="cnopka">
                                                <button className="button-1" onClick={handleReview}>
                                                    Оставить отзыв
                                                </button>

                                                <button className="button-2" onClick={handleRepeat}>
                                                    Повторить заказ
                                                </button>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                   
                    {activeTab === "feedback" && (
                        <div className="feedback-wrapper">
                            <h2>Обратная связь</h2>

                            <p className="desc">
                                Разнообразный и богатый опыт сложившаяся структура организации требуют определения
                                и уточнения модели развития.
                            </p>

                            <p className="desc-sm">
                                Идейные соображения высшего порядка, а также сложившаяся структура организации играет 
                                важную роль в формировании систем массового участия.
                            </p>

                            <form className="form-box">
                                <select>
                                    <option>Выбрать тему обращения</option>
                                </select>

                                <input type="text" placeholder="Фамилия, Имя и Отчество" />

                                <div className="row">
                                    <input type="text" placeholder="Телефон" />
                                    <input type="email" placeholder="Ваша почта" />
                                </div>

                                <textarea placeholder="Текст сообщения"></textarea>

                                <button>НАПИШИТЕ МНЕ</button>

                                <p className="policy">
                                    Нажимая на кнопку, вы соглашаетесь на обработку{" "}
                                    <a href="#">персональных данных</a>
                                </p>
                            </form>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

export default Lichny;


