import React, { useState } from 'react';

const UserForm = () => {
    const [formData, setFormData] = useState({
        group: '',
        phone: '',
        telegram: '',
        password: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    };

    return (
        <form onSubmit={handleSubmit}>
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
            <button type="submit">Зарегистрироваться</button>
        </form>
    );
};

export default UserForm;