import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../assets/style/header.css'; 

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Если мы НЕ на главной, хедер ВСЕГДА должен быть "как будто прокручен" (белый фон, темный текст)
    // Либо если мы на главной и прокрутили > 50px
    const headerClass = !isHome || isScrolled ? 'home-header home-header-scrolled' : 'home-header';
    
    // Цвет текста: 
    // Белый ТОЛЬКО если мы на главной И в самом верху.
    // Во всех остальных случаях (включая страницу Коллекции) - темный.
    const textColor = isHome && !isScrolled ? '#FFFFFF' : '#2C2C2C';

    return (
        <header className={headerClass} style={{ color: textColor }}>
            <div className="home-header-left">
                <Link to="/" className="home-logo-link">
                    <p className="home-logo-text">YAMAGUCHI TEA</p>
                </Link>
            </div>
            <div className="home-header-center"></div>
            <div className="home-header-right">
                <nav className="home-nav">
                    <Link to="/" className={`home-nav-link ${location.pathname === '/' ? 'home-nav-link-active' : ''}`}>Главная</Link>
                    <Link to="/catalog" className={`home-nav-link ${location.pathname === '/catalog' ? 'home-nav-link-active' : ''}`}>Коллекция</Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;