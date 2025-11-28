import React, { useState } from 'react'
import "./Covid.scss"

function Covid() {

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = () => {
    if (!email.trim()) {
      setMessage("Email киргизиңиз!");
      return;
    }

    const emailCheck = /\S+@\S+\.\S+/;
    if (!emailCheck.test(email)) {
      setMessage("Туура Email жазыңыз!");
      return;
    }

    setMessage("Жазылдыңыз! Рахмат ❤️");
    setEmail("");
  };

  return (
    <div className="wrapper">

      {/* HERO IMAGE CARD */}
      <aside className="hero-card image" style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: "stretch" }}>
        <div style={{ height: "200px", borderRadius: "12px", overflow: "hidden" }}>
          <img
            src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop&s=placeholder"
            alt="beauty"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <div style={{ fontWeight: 800 }}>Өзүн баала — биринчи кадам</div>
          <div style={{ color: "var(--muted)", fontSize: "14px" }}>
            Сулуулук — бул бардыгыбызда бар. Эң маанилүүсү — өзүңдү кам көрүү жана туура адаттарды тандап алуу.
          </div>
        </div>
      </aside>

      {/* TIPS SECTION */}
      <section id="tips" className="hero-card" style={{ marginTop: "22px" }}>
        <h2 style={{ margin: "0 0 10px" }}>Жеңил жана практикалык кеңештер</h2>

        <div className="tips">
          <div className="tip">
            <strong>1. Тазалоо:</strong>
            <p style={{ margin: "8px 0 0", color: "var(--muted)" }}>
              Эртең менен жана түнкүсүн жөнөкөй, химиялык эмес бети тазалооч колдон. Ошондой эле күн сайын SPF сүртүүнү унутпа.
            </p>
          </div>

          <div className="tip">
            <strong>2. Нымдандыруу:</strong>
            <p style={{ margin: "8px 0 0", color: "var(--muted)" }}>
              Кургак тери үчүн жумшак, жирдүү нымдагычтар пайдалуу. Чач үчүн жумшак маска аптасына 1-2 жолу.
            </p>
          </div>

          <div className="tip">
            <strong>3. Диета:</strong>
            <p style={{ margin: "8px 0 0", color: "var(--muted)" }}>
              Көп суу ич жана жашылча-жемиштерди көбөйт. Омега-3 май кислоталары териге пайдалуу.
            </p>
          </div>

          <div className="tip">
            <strong>4. Стресс башкаруу:</strong>
            <p style={{ margin: "8px 0 0", color: "var(--muted)" }}>
              Медитация, жеңил спорт жана сапаттуу уктоо териңизди жакшыртат.
            </p>
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section id="products" style={{ marginTop: "18px" }}>
        <h2>Тандалган продукттар</h2>

        <div style={{ display: "flex", gap: "12px", marginTop: "12px", flexWrap: "wrap" }}>

          <div className="product hero-card" style={{ minWidth: "260px" }}>
            <img
              src="https://images.unsplash.com/photo-1511988617509-a57c8a288659?q=80&w=800&auto=format&fit=crop&s=placeholder"
              alt="product1"
            />
            <div>
              <div style={{ fontWeight: 700 }}>Нымдагыч крем</div>
              <div style={{ color: "var(--muted)", fontSize: "14px" }}>
                Күн сайын колдонууга ыңгайлуу, жеңил текстура.
              </div>
            </div>
          </div>

          <div className="product hero-card" style={{ minWidth: "260px" }}>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYviHLN-PToUV9ImhSyYoCKSd4f65itbK-pQ&s"
              alt="product2"
            />
            <div>
              <div style={{ fontWeight: 700 }}>Күнден коргоочу (SPF)</div>
              <div style={{ color: "var(--muted)", fontSize: "14px" }}>
                Терини ультрафиолет нурларынан коргойт, күнүнө бир нече жолу жаңылоону унутпа.
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="hero-card" style={{ marginTop: "18px" }}>
        <h2 style={{ margin: "0 0 8px" }}>Байланыш жана жазылуу</h2>
        <p style={{ margin: "0 0 12px", color: "var(--muted)" }}>
          Сунуштар менен суроолор үчүн почтага жазыңыз же жарыялануучу кеңештерге жазылыңыз.
        </p>

        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <input
            className="input"
            placeholder="Emailиңиз"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="btn btn-primary" onClick={handleSubscribe}>
            Жазылуу
          </button>
        </div>

        {message && (
          <div style={{ marginTop: "12px", color: "var(--primary)", fontWeight: 600 }}>
            {message}
          </div>
        )}
      </section>

    </div>
  );
}

export default Covid;


