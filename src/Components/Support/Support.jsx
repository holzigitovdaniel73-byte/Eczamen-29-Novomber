import React from 'react'
import "./Support.scss"

function Support() {
  return (
    <div className="support">

      <h2>Поддержка</h2>

      <div className="support-block">
        <label>Тип обращения</label>
        <select>
          <option>Проблема с приложением</option>
          <option>Ошибка при оплате</option>
          <option>Не могу войти в аккаунт</option>
          <option>Предложение по улучшению</option>
          <option>Другое</option>
        </select>
      </div>

      <div className="support-block">
        <label>Опишите вашу проблему</label>
        <textarea placeholder="Напишите подробно, чтобы мы могли быстрее помочь..." />
      </div>

   
      <div className="support-upload">
        <label>Прикрепить файл (по желанию)</label>
        <div className="upload-box">
          <p>Перетащите файл сюда или нажмите для выбора</p>
        </div>
      </div>

      <div className="support-block">
        <label>Email для связи</label>
        <input type="email" placeholder="example@gmail.com" />
      </div>

      <button className="support-btn">Отправить</button>

      <div className="support-faq">
        <h3>Частые вопросы</h3>

        <div className="faq-item">
          <p className="q">Как быстро отвечает поддержка?</p>
          <p className="a">Обычно в течение 10–30 минут.</p>
        </div>

        <div className="faq-item">
          <p className="q">Могу ли я удалить свой аккаунт?</p>
          <p className="a">Да, напишите нам через эту форму.</p>
        </div>

        <div className="faq-item">
          <p className="q">Почему не приходят уведомления?</p>
          <p className="a">Проверьте настройки уведомлений в профиле.</p>
        </div>
      </div>

    </div>
  )
}

export default Support
