// server/models.js
const { DataTypes } = require('sequelize');
const sequelize = require('./database');

// 1. Модель ЧАЯ (Таблица teas)
const Tea = sequelize.define('Tea', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    subtitle: { // "Императорский выбор" и т.д.
        type: DataTypes.STRING, 
        allowNull: true
    },
    short_description: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    description: { // Полное описание для детальной страницы
        type: DataTypes.TEXT,
        allowNull: true
    },
    history: {
        type: DataTypes.TEXT
    },
    location_city: {
        type: DataTypes.STRING
    },
    location_country: {
        type: DataTypes.STRING
    },
    type: { // Зеленый, Матча и т.д.
        type: DataTypes.STRING
    },
    taste: { // Травянистый, Сладкий
        type: DataTypes.STRING
    },
    season: { // Весна, Осень
        type: DataTypes.STRING
    },
    // Параметры заваривания (храним как строки, чтобы писать "2-3 г")
    brew_amount: {
        type: DataTypes.STRING
    },
    brew_temperature: {
        type: DataTypes.STRING // Можно STRING, чтобы писать "70-80"
    },
    brew_time: {
        type: DataTypes.STRING
    }
});

// 2. Модель ИЗОБРАЖЕНИЙ (Таблица tea_images)
const TeaImage = sequelize.define('TeaImage', {
    image_path: {
        type: DataTypes.STRING,
        allowNull: false
    },
    image_role: {
        type: DataTypes.STRING, // 'card_1', 'card_2', 'page'
        allowNull: false
    }
});

// 3. Настройка СВЯЗЕЙ (Один чай имеет много картинок)
Tea.hasMany(TeaImage, { onDelete: 'CASCADE' });
TeaImage.belongsTo(Tea);

module.exports = { Tea, TeaImage };