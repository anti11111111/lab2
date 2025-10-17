import React from 'react';
import { useApp } from '../contexts/AppContext';
import './Dashboard.css';

function Dashboard() {
  const { user, purchaseHistory } = useApp();

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1>Личный кабинет</h1>
          <p>Добро пожаловать, {user?.name}!</p>
        </div>
        
        <div className="dashboard-grid">
          <div className="dashboard-card card profile-section">
            <h3>Мой профиль</h3>
            <div className="profile-info">
              <p><strong>Имя:</strong> {user?.name}</p>
              <p><strong>Email:</strong> {user?.email}</p>
              <p><strong>Статус:</strong> Активный фанат</p>
              <p><strong>Всего покупок:</strong> {purchaseHistory.length}</p>
            </div>
          </div>
          
          <div className="dashboard-card card purchase-history-section">
            <h3>История покупок</h3>
            {purchaseHistory.length === 0 ? (
              <div className="empty-history">
                <p>У вас еще нет завершенных покупок</p>
                <p className="history-hint">Совершите покупку в нашем магазине, и она появится здесь!</p>
              </div>
            ) : (
              <div className="purchase-list">
                {purchaseHistory.map(purchase => (
                  <div key={purchase.id} className="purchase-item">
                    <div className="purchase-header">
                      <span className="purchase-date">Заказ от {formatDate(purchase.date)}</span>
                      <span className="purchase-total">€{purchase.total.toFixed(2)}</span>
                    </div>
                    <div className="purchase-items">
                      {purchase.items.map(item => (
                        <div key={`${purchase.id}-${item.id}`} className="purchase-item-detail">
                          <img src={item.image} alt={item.name} className="purchase-item-image" />
                          <div className="purchase-item-info">
                            <span className="purchase-item-name">{item.name}</span>
                            <span className="purchase-item-quantity">×{item.quantity}</span>
                          </div>
                          <span className="purchase-item-price">€{(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div className="dashboard-card card">
            <h3>Избранное</h3>
            <p>Сохраняйте понравившиеся товары</p>
            <div className="feature-coming">
              <span>Скоро будет доступно</span>
            </div>
          </div>
          
          <div className="dashboard-card card">
            <h3>Бонусная программа</h3>
            <p>Участвуйте в бонусной программе FC Barcelona</p>
            <div className="loyalty-stats">
              <div className="loyalty-points">
                <strong>Бонусные баллы:</strong> {purchaseHistory.length * 10}
              </div>
              <div className="loyalty-level">
                <strong>Уровень:</strong> {purchaseHistory.length >= 5 ? 'Gold' : purchaseHistory.length >= 2 ? 'Silver' : 'Bronze'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;