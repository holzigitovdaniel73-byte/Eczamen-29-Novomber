import React, { useState } from "react";
import "./Notifications.scss";

function Notifications() {
  const [push, setPush] = useState(true);
  const [email, setEmail] = useState(true);
  const [sms, setSms] = useState(false);
  const [promo, setPromo] = useState(true);
  const [medicine, setMedicine] = useState(false);

  const disableAll = () => {
    setPush(false);
    setEmail(false);
    setSms(false);
    setPromo(false);
    setMedicine(false);
  };

  return (
    <div className="notify-page">
      <h1>Уведомления</h1>

      <div className="notify-block">
        <h3>Типы уведомлений</h3>

        <label>
          <input type="checkbox" checked={push} onChange={() => setPush(!push)} />
          Push-уведомления
        </label>

        <label>
          <input type="checkbox" checked={email} onChange={() => setEmail(!email)} />
          Email уведомления
        </label>

        <label>
          <input type="checkbox" checked={sms} onChange={() => setSms(!sms)} />
          SMS уведомления
        </label>
      </div>

      <div className="notify-block">
        <h3>Персональные оповещения</h3>

        <label>
          <input type="checkbox" checked={promo} onChange={() => setPromo(!promo)} />
          Оповещения о скидках и акциях
        </label>

        <label>
          <input
            type="checkbox"
            checked={medicine}
            onChange={() => setMedicine(!medicine)}
          />
          Напоминания о приёме лекарств
        </label>
      </div>

      <button className="disable-btn" onClick={disableAll}>
        Выключить все уведомления
      </button>
    </div>
  );
}

export default Notifications;

