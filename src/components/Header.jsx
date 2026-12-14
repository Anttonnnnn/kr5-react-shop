import { Link, NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="header__top">
        <Link to="/" className="header__logo">
          SBD STORE
        </Link>

        <div className="header__description">
          Экипировка для силовых тренировок
        </div>
      </div>

      <nav className="header__nav">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? "header__nav-link header__nav-link--active" : "header__nav-link"
          }
        >
          Главная
        </NavLink>

        <NavLink
          to="/catalog"
          className={({ isActive }) =>
            isActive ? "header__nav-link header__nav-link--active" : "header__nav-link"
          }
        >
          Каталог
        </NavLink>

        <NavLink
          to="/cart"
          className={({ isActive }) =>
            isActive ? "header__nav-link header__nav-link--active" : "header__nav-link"
          }
        >
          Корзина
        </NavLink>

        <NavLink
          to="/order"
          className={({ isActive }) =>
            isActive ? "header__nav-link header__nav-link--active" : "header__nav-link"
          }
        >
          Оформить заявку
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;