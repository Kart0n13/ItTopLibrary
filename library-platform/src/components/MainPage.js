import './MainPage.css';
import React from 'react';
import { Link } from 'react-router-dom'; // Для навигации по страницам

const MainPage = () => {
    // Проверяем, является ли пользователь администратором
    const isAdmin = localStorage.getItem('isAdmin') === 'true'; // Читаем из localStorage

    return (
        <div className="main-container">
            <div className="main-content">
                <h1 className="main-title">Библиотечная платформа</h1>
                <p className="main-description">
                    Добро пожаловать в нашу библиотечную платформу! Управляйте библиотечным фондом, находите книги, выдавайте их, возвращайте и следите за сроками. Все это в одном месте!
                </p>
                
                <div className="buttons-container">
                    {/* Кнопка каталог */}
                    <Link to="/catalog">
                        <button className="main-button">Каталог книг</button>
                    </Link>
                </div>

                <div className="search-container">
                    <input
                        type="text"
                        placeholder="Поиск книг..."
                        className="search-input"
                    />
                    <button className="search-button">Найти</button>
                </div>

                <div className="links-container">
                    <Link to="/user-page" className="link">Пользовательский кабинет</Link>
                    
                    {/* Показать кнопку только если это администратор */}
                    {isAdmin && (
                        <Link to="/admin-dashboard" className="link">Админ-панель</Link>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MainPage;