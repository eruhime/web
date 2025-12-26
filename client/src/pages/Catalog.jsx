import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
// Обычный импорт стилей (без 's from')
import '../assets/style/catalog.css'; 

const Catalog = () => {
    const [teas, setTeas] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:3001/api/teas')
            .then(response => {
                setTeas(response.data);
                
                // Анимация: ищем элементы по обычному классу
                setTimeout(() => {
                    const cards = document.querySelectorAll('.catalog-product-card');
                    
                    cards.forEach((card, index) => {
                        // Начальные стили уже заданы в CSS, тут просто добавляем класс
                        setTimeout(() => {
                            card.classList.add('visible');
                        }, index * 150);
                    });
                }, 100);
            })
            .catch(error => console.error(error));
    }, []);

    const getImage = (images, role) => {
        if (!images) return '';
        const img = images.find(i => i.image_role === role);
        return img ? img.image_path : '';
    };

    return (
        <main className="catalog-main">
            <div id="catalog-leaves-container"></div>

            <section className="catalog-title-section">
                <h1 className="catalog-main-title">Императорская Коллекция</h1>
                <p className="catalog-subtitle">Избранные сорта, собранные вручную</p>
            </section>

            <section className="catalog-grid-container">
                {teas.map((tea) => (
                    <Link to={`/product/${tea.id}`} className="catalog-card-link" key={tea.id}>
                        <div className="catalog-product-card">
                            <div className="catalog-card-image-wrapper">
                                <img 
                                    src={getImage(tea.TeaImages, 'card_1')} 
                                    className="catalog-img-static" 
                                    alt={tea.name} 
                                />
                                <img 
                                    src={getImage(tea.TeaImages, 'card_2')} 
                                    className="catalog-img-hover" 
                                    alt={tea.name} 
                                />
                            </div>
                            <div className="catalog-card-info">
                                <h3 className="catalog-card-title">{tea.name}</h3>
                                <p className="catalog-card-meta">
                                    {tea.location_city} • {tea.location_country}
                                </p>
                            </div>
                        </div>
                    </Link>
                ))}
            </section>
        </main>
    );
};

export default Catalog;