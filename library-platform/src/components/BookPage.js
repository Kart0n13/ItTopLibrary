import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import books from './data/books';

const BookPage = () => {

const { id } = useParams();
const navigate = useNavigate();

const book = books.find(b => b.id === Number(id));

if (!book) {
return <h1>Книга не найдена</h1>;
}

return (

<div style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>

<button
onClick={() => navigate('/catalog')}
style={{ marginBottom: "20px", cursor: "pointer" }}
>
← Назад в каталог
</button>

<img
src={book.cover}
alt={book.title}
style={{
width: "200px",
marginBottom: "20px"
}}
/>

<h1>{book.title}</h1>

<h3>{book.author}</h3>

<p style={{ marginTop: "20px", lineHeight: "1.6" }}>
{book.description}
</p>

</div>

);
};

export default BookPage;