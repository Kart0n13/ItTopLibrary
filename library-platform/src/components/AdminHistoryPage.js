import React from 'react';
import { Link } from 'react-router-dom';

const AdminHistoryPage = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>История выдач</h1>
      <p>Здесь позже будет отображаться история выдач каждой книги каждому пользователю.</p>
      <Link to="/admin-dashboard">← Назад в панель администратора</Link>
    </div>
  );
};

export default AdminHistoryPage;