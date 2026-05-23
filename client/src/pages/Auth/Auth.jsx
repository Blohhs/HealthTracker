import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

function Auth() {
  const [activeForm, setActiveForm] = useState('register');
  const navigate = useNavigate();

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        
        {activeForm === 'register' && (
          <div className="auth-card register-card">
            <h2>Зарегистрироваться</h2>
            <div className="auth-line"></div>
            
            <form onSubmit={handleAuthSubmit} className="auth-inner-box">
              <input type="text" placeholder="email или телефон" required />
              <input type="password" placeholder="пароль" required />
              <input type="password" placeholder="повторите пароль" required />
              
              <button type="submit" className="auth-submit-btn" style={{backgroundColor: '#ffffff', color: '#386953', border: 'none', borderRadius: '12px', width: '100%', height: '50px', fontSize: '16px', fontWeight: '500', cursor: 'pointer', marginBottom: '15px'}}>
                ОК
              </button>

              <button 
                type="button"
                className="auth-switch-btn login-toggle-btn" 
                onClick={() => setActiveForm('login')} 
              >
                Есть аккаунт? Войти
              </button>
            </form>
            
            <Link to="/" className="auth-back-link">На главную</Link>
          </div>
        )}

        {activeForm === 'login' && (
          <div className="auth-card login-card">
            <h2>Войти</h2>
            <div className="auth-line"></div>
            
            <form onSubmit={handleAuthSubmit} className="auth-inner-box">
              <input type="text" placeholder="email или телефон" required />
              <input type="password" placeholder="пароль" required />
              
              <button type="submit" className="auth-submit-btn">Войти</button>
              
              <button 
                type="button"
                className="auth-switch-btn register-toggle-btn" 
                onClick={() => setActiveForm('register')} 
              >
                Нет аккаунта? Зарегистрироваться
              </button>
            </form>
            
            <Link to="/" className="auth-back-link">На главную</Link>
          </div>
        )}

      </div>
    </div>
  );
}

export default Auth;