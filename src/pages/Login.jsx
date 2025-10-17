import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import './Login.css';

function Login() {
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });
  const { setUser } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Простая имитация входа
    if (credentials.email && credentials.password) {
      setUser({
        id: 1,
        name: 'Fan',
        email: credentials.email
      });
      navigate('/dashboard');
    } else {
      alert('Пожалуйста, заполните все поля');
    }
  };

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="login">
      <div className="container">
        <div className="login-content">
          <div className="login-card card">
            <h2>Вход в систему</h2>
            <p>Войдите в свой аккаунт FC Barcelona</p>
            
            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={credentials.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="password">Пароль</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={credentials.password}
                  onChange={handleChange}
                  placeholder="Введите пароль"
                  required
                />
              </div>
              
              <button type="submit" className="btn btn-primary login-btn">
                Войти
              </button>
            </form>
            
            <div className="login-demo">
              <p>Для демонстрации используйте любые данные</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;