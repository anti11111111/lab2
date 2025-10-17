import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import './Cart.css';

function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, addPurchaseHistory, user } = useApp();
  const navigate = useNavigate();

  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (!user) {
      alert('Пожалуйста, войдите в систему для оформления заказа');
      navigate('/login');
      return;
    }

    // Сохраняем покупку в историю
    addPurchaseHistory({
      items: [...cart],
      total: totalPrice
    });

    alert('Заказ оформлен! Спасибо за покупку! История сохранена в вашем профиле.');
    // Корзина очищается автоматически в редьюсере
    navigate('/dashboard');
  };

  if (cart.length === 0) {
    return (
      <div className="cart">
        <div className="container">
          <div className="empty-cart">
            <h2>Ваша корзина пуста</h2>
            <p>Добавьте товары из нашего магазина</p>
            <Link to="/catalog" className="btn btn-primary">
              Перейти в магазин
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="container">
        <h1>Корзина покупок</h1>
        
        {!user && (
          <div className="login-warning">
            <p>⚠️ Для сохранения истории покупок необходимо <Link to="/login">войти в систему</Link></p>
          </div>
        )}
        
        <div className="cart-content">
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item card">
                <div className="item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p className="item-description">{item.description}</p>
                  <p className="item-price">€{item.price}</p>
                </div>
                <div className="item-controls">
                  <div className="quantity-controls">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="quantity-btn"
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="quantity-btn"
                    >
                      +
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="btn btn-danger remove-btn"
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="cart-summary card">
            <h3>Итог заказа</h3>
            <div className="summary-row">
              <span>Товары ({cart.reduce((total, item) => total + item.quantity, 0)})</span>
              <span>€{totalPrice.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Доставка</span>
              <span>Бесплатно</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row total">
              <span>Итого</span>
              <span>€{totalPrice.toFixed(2)}</span>
            </div>
            <button onClick={handleCheckout} className="btn btn-primary checkout-btn">
              Оформить заказ
            </button>
            <button onClick={clearCart} className="btn btn-secondary clear-btn">
              Очистить корзину
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;