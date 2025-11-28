import React, { useState } from 'react';
import "./Otsenca.scss";
import { useNavigate } from "react-router-dom";

import Jyldyz from '../assets/svg/przvezda.svg';
import Zvezda from '../assets/svg/zvezda.svg';
import Dalshe from '../assets/svg/dalshe.svg';
import Partner from './Partner';

function Otsenca() {
    const [isOpen, setIsOpen] = useState(false);
    const [text, setText] = useState("");
    const [reviews, setReviews] = useState([]);
    const [showMyReviews, setShowMyReviews] = useState(false);

    const navigate = useNavigate();

    const handleSend = () => {
        if (text.trim() === "") {
            return alert("Отзыв пустой!");
        }

        const newReview = {
            name: "Вы, сейчас",
            text: text
        };

        setReviews((prev) => [newReview, ...prev]);
        setText("");
        setIsOpen(false);

        // Переход на страницу СПАСИБО
        navigate("/spasibo");
    };

    return (
        <div className='wrapper'>
            <div className='new-otsenci'>
                <div className='srednay'>
                    <h3>Cредняя <br />оценка<br />аптеки</h3>
                    <h1>4.8</h1>

                    <div className='iconca-jyldyz'>
                        <img src={Jyldyz} alt="" />
                        <img src={Jyldyz} alt="" />
                        <img src={Jyldyz} alt="" />
                        <img src={Jyldyz} alt="" />
                        <img src={Zvezda} alt="" />
                    </div>

                    <p>
                        Общий рейтинг на основе 4349 <br /> отзывов наших покупателей
                    </p>

                    <button onClick={() => setIsOpen(true)}>
                        Оставить отзыв
                    </button>
                </div>

                <div className='new-text'>
                    {showMyReviews && reviews.length === 0 && (
                        <p>Пока нет ваших отзывов</p>
                    )}

                    {showMyReviews &&
                        reviews.map((rev, index) => (
                            <div
                                className="new-commentary"
                                key={index}
                            >
                                <h4>{rev.name}</h4>

                                <div className='img'>
                                    <img src={Jyldyz} alt="" />
                                    <img src={Jyldyz} alt="" />
                                    <img src={Jyldyz} alt="" />
                                    <img src={Jyldyz} alt="" />
                                    <img src={Zvezda} alt="" />
                                </div>

                                <p>{rev.text}</p>
                            </div>
                        ))}

               
                </div>
            </div>

         
            {isOpen && (
                <div className="modal-otzyv">
                    <div className="modal-content">
                        <h2>Оставить отзыв</h2>

                        <textarea
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            placeholder="Напишите ваш отзыв..."
                        ></textarea>

                        <div className="modal-btns">
                            <button className="send" onClick={handleSend}>
                                Отправить
                            </button>
                            <button className="close" onClick={() => setIsOpen(false)}>
                                Закрыть
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <br /><br /><br />
            <Partner />
        </div>
    );
}

export default Otsenca;



