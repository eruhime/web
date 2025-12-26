import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

// Обычный импорт, как и везде
import '../assets/style/title.css';

const ProductPage = () => {
    const { id } = useParams();
    const [tea, setTea] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:3001/api/teas/${id}`)
            .then(response => {
                setTea(response.data);

                // Анимация
                setTimeout(() => {
                    // Используем обычный селектор по классу (без s)
                    const productDetails = document.querySelector('.product-details-container');
                    if (productDetails) {
                        productDetails.style.opacity = '0';
                        productDetails.style.transform = 'translateX(30px)';
                        productDetails.style.transition = 'all 1s ease';
                        
                        requestAnimationFrame(() => {
                            productDetails.style.opacity = '1';
                            productDetails.style.transform = 'translateX(0)';
                        });
                    }
                }, 100);
            })
            .catch(error => console.error("Ошибка:", error));
            
        window.scrollTo(0, 0);
    }, [id]);

    if (!tea) return <div style={{height: '100vh', backgroundColor: '#F4F4F0'}}></div>;

    // Безопасный поиск картинки
    const mainImage = tea.TeaImages && tea.TeaImages.find(img => img.image_role === 'page')
        ? tea.TeaImages.find(img => img.image_role === 'page').image_path
        : '';

    return (
        // Убираем s[...] и ставим просто строки "..."
        <main className="product-main">
            <section className="product-hero-section">
                <div className="product-image-container">
                    <img src={mainImage} className="product-main-image" alt={tea.name} />
                </div>

                <div className="product-details-container">
                    <div className="product-content-wrapper">
                        <p className="product-subtitle-text">{tea.subtitle}</p>
                        <h1 className="product-title-text">{tea.name}</h1>
                        <p className="product-description-text">
                            {tea.description}
                        </p>

                        <div className="product-specs-list">
                            <div className="product-spec-item">
                                <p className="product-spec-label">Происхождение</p>
                                <p className="product-spec-value">{tea.location_city}, {tea.location_country}</p>
                            </div>
                            <div className="product-spec-item">
                                <p className="product-spec-label">Тип</p>
                                <p className="product-spec-value">{tea.type}</p>
                            </div>
                            <div className="product-spec-item">
                                <p className="product-spec-label">Вкус</p>
                                <p className="product-spec-value">{tea.taste}</p>
                            </div>
                            <div className="product-spec-item">
                                <p className="product-spec-label">Сезон</p>
                                <p className="product-spec-value">{tea.season}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="product-guide-section">
                <h2 className="product-guide-title">Ритуал заваривания</h2>
                <div className="product-steps-grid">
                    <div className="product-step-card">
                        <div className="product-step-icon">
                           <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2C2C2C" strokeWidth="1.5"><path d="M6 9v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9M6 9l2-6h8l2 6M6 9h12" /></svg>
                        </div>
                        <h4 className="product-step-heading">Количество</h4>
                        <p className="product-step-value">{tea.brew_amount}</p>
                    </div>
                    <div className="product-step-card">
                        <div className="product-step-icon">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2C2C2C" strokeWidth="1.5"><path d="M12 21a9 9 0 1 0-9-9c0 4.97 9 13 9 13s9-8.03 9-13a9 9 0 0 0-9-9z"/><circle cx="12" cy="10" r="3"/></svg>
                        </div>
                        <h4 className="product-step-heading">Температура</h4>
                        <p className="product-step-value">{tea.brew_temperature}</p>
                    </div>
                    <div className="product-step-card">
                        <div className="product-step-icon">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2C2C2C" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                        </div>
                        <h4 className="product-step-heading">Время</h4>
                        <p className="product-step-value">{tea.brew_time}</p>
                    </div>
                </div>
            </section>

            <section className="product-story-section">
                <div className="product-story-container">
                    <h3 className="product-story-title">История</h3>
                    <div className="product-story-text">
                        <p className="product-paragraph">
                           {tea.history}
                        </p>
                    </div>
                    <div className="product-story-line"></div>
                </div>
            </section>
        </main>
    );
};

export default ProductPage;