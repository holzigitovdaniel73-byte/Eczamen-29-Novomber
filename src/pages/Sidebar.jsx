import React from "react";
import "./Sidebar.scss";
import { Link } from "react-router-dom";

function Sidebar({ open, onClose }) {
    return (
        <>
            <div className={`sidebar ${open ? "open" : ""}`}>
                <h2>Служебные страницы</h2>

                
                    <ul>
                        <li><Link to={"/"}>Главная страница</Link></li>
                        <li><Link to="/lichny">Личный кабинет</Link></li>
                        <li><Link to="/settings">Настройки</Link></li>
                        <li><Link to="/notifications">Уведомления</Link></li>
                        <li> <Link to={"/support"}>Поддержка</Link></li>
                    </ul>

                 
            </div>

            {open && <div className="sidebar-bg" onClick={onClose}></div>}
        </>
    );
}

export default Sidebar;

