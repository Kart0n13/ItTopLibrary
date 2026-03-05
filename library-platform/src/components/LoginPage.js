import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Для навигации

const LoginPage = () => {
    const [isAdmin, setIsAdmin] = useState(false);
    const [formData, setFormData] = useState({
        group: '',
        phone: '',
        telegram: '',
        password: '',
        login: '',
    });

    const navigate = useNavigate(); // Для навигации

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Логика для пользователя
        if (!isAdmin) {
            if (
                formData.group &&
                formData.phone === '123' &&
                formData.telegram === '@123' &&
                formData.password === '123'
            ) {
                // Перенаправление на главную страницу при успешном входе
                localStorage.setItem('isAdmin', 'false'); // Пользователь не администратор
                navigate('/main');
            } else {
                alert('Неверные данные для входа (пользователь)');
            }
        }

        // Логика для администратора
        if (isAdmin) {
            if (formData.login === 'admin123' && formData.password === '123') {
                // Сохраняем информацию о том, что это админ
                localStorage.setItem('isAdmin', 'true'); // Админ
                navigate('/main');
            } else {
                alert('Неверные данные для входа (администратор)');
            }
        }
    };

    return (
        <div className="registration-container">
            <div className="registration-box">
                <h2>Войти</h2>
                <div className="toggle-forms">
                    <button onClick={() => setIsAdmin(false)}>Как пользователь</button>
                    <button onClick={() => setIsAdmin(true)}>Как администратор</button>
                </div>

                <form onSubmit={handleSubmit}>
                    {isAdmin ? (
                        <>
                            <input
                                type="text"
                                name="login"
                                placeholder="Логин"
                                value={formData.login}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="password"
                                name="password"
                                placeholder="Пароль"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </>
                    ) : (
                        <>
                            <select
                                name="group"
                                value={formData.group}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Выберите группу</option>
                                <option value="1">Группа 1</option>
                                <option value="2">Группа 2</option>
                                <option value="3">Группа 3</option>
                            </select>
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Номер телефона"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="text"
                                name="telegram"
                                placeholder="Телеграм (@....)"
                                value={formData.telegram}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="password"
                                name="password"
                                placeholder="Пароль"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </>
                    )}
                    <button type="submit">Войти</button>
                </form>

                <div className="login-link">
                    <a href="/register">Нет аккаунта? Зарегистрироваться</a>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;