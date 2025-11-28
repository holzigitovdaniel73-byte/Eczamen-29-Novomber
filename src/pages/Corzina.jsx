import React from "react";
import "./Corzina.scss";
import { useSelector, useDispatch } from "react-redux";
import {
    removeFromCart,
    clearCart,
    increaseQty,
    decreaseQty,
} from "../redux/Cart/cartSlice"

function Corzina() {
    const dispatch = useDispatch();
    const { items } = useSelector((state) => state.cart);

    const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <div className="cart-page">

            <div className="cart-header">
                <h1>Корзина</h1>
                <button className="clear-cart" onClick={() => dispatch(clearCart())}>
                    Очистить корзину
                </button>
            </div>

            <div className="cart-container">

                <div className="cart-items">
                    {items.length === 0 ? (
                        <h2 className="empty">Корзина пуста</h2>
                    ) : (
                        items.map((item) => (
                            <div className="cart-item" key={item.id}>

                                <img src={item.img} alt={item.name} className="product-image" />

                                <div className="product-info">
                                    <h3>{item.name}</h3>
                                   
                                </div>

                                <div className="product-price">
                                    <h2>{item.price * item.quantity} руб.</h2>
                                    {item.oldPrice && (
                                        <span className="old-price">{item.price} руб.</span>
                                    )}
                                </div>

                                <div className="qty-block">
                                    <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
                                </div>

                                <button
                                    className="remove-btn"
                                    onClick={() => dispatch(removeFromCart(item.id))}
                                >
                                    ✕
                                </button>
                            </div>
                        ))
                    )}
                </div>

                <div className="cart-summary">
                    <h3>Ваш заказ</h3>

                    <div className="summary-row">
                        <span>Итого без доставки:</span>
                        <strong>{total} руб.</strong>
                    </div>

                    <button className="checkout-btn">Оформить заказ</button>

                    <div className="promo-block">
                        
                        <button className="promo-btn"></button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Corzina;
