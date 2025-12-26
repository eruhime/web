import React from 'react';
// Импортируем стили футера (hooter.css -> переименуй в footer.css для порядка, или оставь как есть)
import '../assets/style/hooter.css'; 

const Footer = () => {
    return (
        <footer className="home-footer">
            <div className="home-footer-content">
                <div className="home-footer-left">
                    <p className="home-footer-logo">YAMAGUCHI</p>
                </div>
                <div className="home-footer-center">
                    <p className="footer-quote">«Истинная красота кроется в несовершенстве. Ваби-саби.»</p>
                </div>
                <div className="home-footer-right">
                    <p className="home-footer-copy">© 2025 Art of Tea</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;