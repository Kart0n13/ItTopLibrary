import './AdminDashboard.css'; 
import React from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="admin-dashboard-container">
      <div className="admin-dashboard-content">
        <h1 className="admin-dashboard-title">Панель администратора</h1>
        <p className="admin-dashboard-description">
          Управляйте библиотечным фондом, отслеживайте пользователей и сроки возврата.
        </p>
        
        <div className="cards-container">
          {/* Карточка для "Все книги" */}
          <div className="admin-card">
            <h3>Все книги</h3>
            <p>Просмотр каталога книг с их состояниями</p>
            <button className="card-button" onClick={() => navigate('/catalog')}>Управлять</button>
          </div>

          {/* Карточка для "Читатели" */}
          <div className="admin-card">
            <h3>Читатели</h3>
            <p>Просмотр текущих пользователей, которые взяли книги</p>
            <button className="card-button" onClick={() => navigate('/admin/users')}>Просмотреть</button>
          </div>

          {/* Карточка для "Telegram-бот" */}
          <div className="admin-card">
            <h3>Telegram-бот</h3>
            <p>Настройка авто-уведомлений о возврате книг</p>
            <button className="card-button" onClick={() => alert("Настройка Telegram-бота пока недоступна")}>Настроить</button>
          </div>

          {/* Карточка для "История выдач" */}
          <div className="admin-card">
            <h3>История выдач</h3>
            <p>Просмотр кто, когда и какие книги брал</p>
            <button className="card-button" onClick={() => navigate('/admin/history')}>Просмотреть</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;