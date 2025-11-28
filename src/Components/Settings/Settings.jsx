import React, { useState } from "react";
import "./Settings.scss";

function Settings() {
  const [name, setName] = useState("Имя пользователя");
  const [email, setEmail] = useState("example@mail.com");
  const [phone, setPhone] = useState("+7 (999) 123-45-67");
  const [notify, setNotify] = useState(true);
  const [password, setPassword] = useState("");

  return (
    <div className="settings-page">
      <h1>Настройки профиля</h1>

      <div className="setting-block">
        <h3>Личная информация</h3>
        <label>
          Имя:
          <input 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            type="text" 
          />
        </label>

        <label>
          Email:
          <input 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            type="email" 
          />
        </label>

        <label>
          Телефон:
          <input 
            value={phone} 
            onChange={(e) => setPhone(e.target.value)} 
            type="text" 
          />
        </label>

        <button className="save-btn">Сохранить</button>
      </div>


      <div className="setting-block">
        <h3>Уведомления</h3>

        <div className="notify">
          <label>
            <input 
              type="checkbox" 
              checked={notify} 
              onChange={() => setNotify(!notify)} 
            />
            Получать уведомления
          </label>
        </div>
      </div>


      <div className="setting-block">
        <h3>Сменить пароль</h3>

        <label>
          Новый пароль:
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        <button className="save-btn">
          Обновить пароль
        </button>
      </div>
    </div>
  );
}

export default Settings;

