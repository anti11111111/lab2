import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Добро пожаловать в FC Barcelona</h1>
          <p>Официальный магазин футбольного клуба "Барселона"</p>
          <Link to="/catalog" className="btn btn-primary hero-btn">
            Перейти в магазин
          </Link>
        </div>
        <div className="hero-image">
          <img src="https://spain-costas.com/storage/blog_image/61/conversions/camp-nou-madanis-big.jpg" alt="Camp Nou" />
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Почему выбирают нас?</h2>
          <div className="features-grid">
            <div className="feature-card card">
              <div className="feature-icon">⚽</div>
              <h3>Официальная продукция</h3>
              <p>Только оригинальная продукция от FC Barcelona</p>
            </div>
            <div className="feature-card card">
              <div className="feature-icon">🚚</div>
              <h3>Быстрая доставка</h3>
              <p>Доставка по всему миру в кратчайшие сроки</p>
            </div>
            <div className="feature-card card">
              <div className="feature-icon">⭐</div>
              <h3>Лучшее качество</h3>
              <p>Гарантия качества на всю продукцию</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;