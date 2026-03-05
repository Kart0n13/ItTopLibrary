import './App.css'; 
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import RegistrationPage from './components/RegistrationPage';
import LoginPage from './components/LoginPage';
import MainPage from './components/MainPage';
import CatalogPage from './components/CatalogPage';
import UserPage from './components/UserPage';
import AdminDashboard from './components/AdminDashboard';
import AdminUsersPage from './components/AdminUsersPage';    // <-- добавь этот импорт
import AdminHistoryPage from './components/AdminHistoryPage';// <-- добавь этот импорт
import BookPage from './components/BookPage';

function App() {
    return (
        <Router>
            <Routes>
            <Route path="/" element={<Navigate to="/register" />} />
        <Route path="/register" element={<RegistrationPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/main" element={<MainPage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/user-page" element={<UserPage />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminUsersPage />} />
        <Route path="/admin/history" element={<AdminHistoryPage />} />
        <Route path="/book/:id" element={<BookPage />} />
            </Routes>
        </Router>
    );
}

export default App;