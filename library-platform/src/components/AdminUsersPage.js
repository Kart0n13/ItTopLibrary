import React from 'react';
import { Link } from 'react-router-dom';

const AdminUsersPage = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Список пользователей</h1>
      <p>Здесь позже будет отображаться список всех зарегистрированных пользователей.</p>
      <Link to="/admin-dashboard">← Назад в панель администратора</Link>
    </div>
  );
};

export default AdminUsersPage;