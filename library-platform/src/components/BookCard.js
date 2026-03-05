// src/components/BookCard.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const BookCard = ({ id, title, author, cover }) => {
  const navigate = useNavigate();
  const isAdmin = localStorage.getItem('isAdmin') === 'true';

  // Получаем статус из localStorage или ставим "свободна"
  const [status, setStatus] = useState(() => {
    const savedStatus = localStorage.getItem(`book_status_${id}`);
    return savedStatus ? savedStatus : "свободна";
  });

  useEffect(() => {
    localStorage.setItem(`book_status_${id}`, status);
  }, [id, status]);

  const openBook = () => {
    navigate(`/book/${id}`);
  };

  const handleReserve = () => {
    if (isAdmin) {
      alert("Администратор не может бронировать книги!");
      return;
    }
    if (status === "свободна") {
      setStatus("забронирована");
    } else {
      alert("Эта книга уже забронирована!");
    }
  };

  return (
    <div className="book-card">
      <img src={cover} alt={title} className="book-cover" />
      <h3 className="book-title">{title}</h3>
      <p className="book-author">{author}</p>
      <p className={`book-status ${status === "забронирована" ? "reserved" : "available"}`}>
        Статус: {status}
      </p>
      <div className="book-buttons">
        <button className="book-button" onClick={openBook}>Подробнее</button>
        {!isAdmin && (
          <button className="book-button reserve-button" onClick={handleReserve}>
            {status === "свободна" ? "Забронировать" : "Забронирована"}
          </button>
        )}
      </div>
    </div>
  );
};

export default BookCard;