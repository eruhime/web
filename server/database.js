const { Sequelize } = require('sequelize');

// Подключаем SQLite
// База данных будет храниться в файле tea.sqlite в этой же папке
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './tea.sqlite',
    logging: false // Отключаем лишний шум в консоли
});

module.exports = sequelize;