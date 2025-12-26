const express = require('express');
const cors = require('cors');
const sequelize = require('./database');
const { Tea, TeaImage } = require('./models');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// === API ===

// 1. Получить все чаи (для каталога)
app.get('/api/teas', async (req, res) => {
    try {
        const teas = await Tea.findAll({
            include: [{ model: TeaImage }]
        });
        res.json(teas);
    } catch (e) {
        console.error(e);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

// 2. Получить один чай по ID (для страницы товара)
app.get('/api/teas/:id', async (req, res) => {
    try {
        const tea = await Tea.findByPk(req.params.id, {
            include: [{ model: TeaImage }]
        });
        if (!tea) return res.status(404).json({ message: 'Чай не найден' });
        res.json(tea);
    } catch (e) {
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

// === ЗАПУСК ===

const start = async () => {
    try {
        // Просто подключаемся, не удаляя данные
        await sequelize.authenticate();
        await sequelize.sync(); 
        console.log('БД подключена.');

        app.listen(PORT, () => {
            console.log(`Сервер работает на http://localhost:${PORT}`);
        });
    } catch (e) {
        console.error('Ошибка запуска:', e);
    }
};

start();