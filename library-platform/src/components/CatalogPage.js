import './CatalogPage.css';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BookCard from './BookCard';
import books from './data/books';

const CatalogPage = () => {

    const navigate = useNavigate();

    const [search, setSearch] = useState('');

    // фильтрация книг
    const filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="catalog-container">

            {/* КНОПКА НАЗАД */}
            <button
                className="back-button"
                onClick={() => navigate('/main')}
            >
                ← На главную
            </button>

            <h1 className="catalog-title">
                Каталог книг
            </h1>

            {/* ПОИСК */}
            <div className="catalog-search">
                <input
                    type="text"
                    placeholder="Поиск по названию или автору..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <span className="search-count">
                    Найдено: {filteredBooks.length}
                </span>
            </div>

            {/* СЕТКА КНИГ */}
            <div className="books-grid">

                {filteredBooks.map((book) => (

                    <BookCard
                        key={book.id}
                        id={book.id}
                        title={book.title}
                        author={book.author}
                        cover={book.cover}
                    />

                ))}

            </div>

        </div>
    );
};

export default CatalogPage;