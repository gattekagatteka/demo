import React from "react";
import { Link } from "react-router-dom";
import "./style.css"

function Header() {
  return (
    <nav>
      <div className="nav-wrapper">
        <Link to="/home" className="brand-logo center">
          Едем, но не точно
        </Link>
        <ul>
          <li>
            <Link to="/contact">
              Оставить заявку
            </Link>
          </li>
          <li>
            <Link to="/list">
              Список заявок
            </Link>
          </li>
          <li style={{ marginLeft: "75px"}}>
            <Link to="/signup">
              Регистрация
            </Link>
          </li>
          <li>
            <Link to="/signin">
              Войти
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export { Header };