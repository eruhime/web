import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './assets/style/style.css'; // Глобальные стили

// Компоненты
import Header from './components/Header';
import Footer from './components/Footer';

// Страницы
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductPage from './pages/ProductPages';

function App() {
  return (
    <Router>
      <div className="home-body">
        <Header />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/product/:id" element={<ProductPage />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;