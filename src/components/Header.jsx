import React from 'react';
import { NavLink } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import './Header.css';

function Header() {
  const { theme, toggleTheme, cart, user, logout } = useApp();
  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <NavLink to="/">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7TBYrzbC5_dbqyM0GyKKelu1oxKAXVhbK7Q&s" alt="FC Barcelona" className="logo-img" />
              <span>FC Barcelona</span>
            </NavLink>
          </div>
          
          <nav className="nav">
            <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Главная
            </NavLink>
            <NavLink to="/catalog" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Магазин
            </NavLink>
            <NavLink to="/cart" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Корзина ({cartItemsCount})
            </NavLink>
            {user ? (
              <>
                <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                  Личный кабинет
                </NavLink>
                <button onClick={logout} className="btn btn-secondary">
                  Выйти
                </button>
              </>
            ) : (
              <NavLink to="/login" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Войти
              </NavLink>
            )}
            <button onClick={toggleTheme} className="theme-toggle">
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;