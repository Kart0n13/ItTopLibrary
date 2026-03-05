import './UserPage.css'; 
import React, { useState } from 'react';

const UserPage = () => {
    // Пример данных
    const [myBooks, setMyBooks] = useState([
        { title: 'Название книги 1', author: 'Автор Один' },
        { title: 'Название книги 2', author: 'Автор Два' },
        { title: 'Название книги 3', author: 'Автор Три' },
    ]);

    const [availableBooks, setAvailableBooks] = useState([
        { title: 'Название книги 4', author: 'Автор Четыре' },
        { title: 'Название книги 5', author: 'Автор Пять' },
    ]);

    const handleSearch = () => {
        // Логика поиска
        alert('Поиск');
    };

    return (
        <div className="user-page-container">
            <div className="user-page-content">
                <h1 className="user-page-title">Пользовательский кабинет</h1>
                <p className="user-page-description">
                    Ваши книги на руках и доступные для записи.
                </p>
                
                <div className="search-container">
                    <input type="text" placeholder="Поиск книг..." className="search-input" />
                    <button className="search-button" onClick={handleSearch}>Найти</button>
                </div>

                <div className="books-section">
                    <h2>Книги на руках</h2>
                    <ul>
                        {myBooks.map((book, index) => (
                            <li key={index} className="book-item">
                                <span>{book.title} — {book.author}</span>
                                <button className="book-action-button">Продлить</button>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="books-section">
                    <h2>Доступные книги</h2>
                    <ul>
                        {availableBooks.map((book, index) => (
                            <li key={index} className="book-item">
                                <span>{book.title} — {book.author}</span>
                                <button className="book-action-button">Записаться</button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default UserPage;