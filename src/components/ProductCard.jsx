import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import './ProductCard.css';

function ProductCard({ product }) {
  const { addToCart, user } = useApp();
  const navigate = useNavigate();
  const [showNotification, setShowNotification] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setShowNotification(true);
    
    // Автоматически скрываем уведомление через 2 секунды
    setTimeout(() => {
      setShowNotification(false);
    }, 2000);
  };

  return (
    <div className="product-card card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <div className="product-overlay">
          <button className="btn btn-primary" onClick={handleAddToCart}>
            В корзину
          </button>
        </div>
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">€{product.price}</span>
          <button className="btn btn-secondary" onClick={handleAddToCart}>
            Купить
          </button>
        </div>
        {showNotification && (
          <div className="add-to-cart-notification">
            ✅ Товар добавлен в корзину!
            {!user && (
              <span className="notification-hint">
                <br />Войдите, чтобы сохранить историю покупок
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductCard;