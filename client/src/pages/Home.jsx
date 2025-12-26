import React from 'react';
import { Link } from 'react-router-dom';
// Импортируем основные стили (style.css)
import '../assets/style/style.css'; 

const Home = () => {
    return (
        <main className="home-main">
            <section className="home-hero-section">
                <div className="home-hero-bg">
                    <img src="https://images.unsplash.com/photo-1542382156909-9ae37b3f56fd?q=80&w=2600&auto=format&fit=crop" alt="Чайная церемония" className="home-hero-image" />
                    <div className="home-hero-overlay"></div>
                </div>
                <div className="home-hero-content">
                    <h1 className="home-hero-title">Искусство Тишины</h1>
                    <p className="home-hero-subtitle">Древняя философия в каждом глотке.</p>
                    <Link to="/catalog" className="home-hero-btn">Исследовать</Link>
                </div>
            </section>

            <section className="home-atmosphere-section">
                <div className="home-atmosphere-container">
                    <p className="home-atmosphere-text">
                        «В суете мира чай возвращает нас к тишине. <br />
                        Это не просто напиток, а путь к самому себе, где каждый глоток — это вдохновение, 
                        а каждая пауза — вечность.»
                    </p>
                </div>
            </section>

            <section className="home-collections-section" id="collections">
                <h2 className="home-collections-title">Пять Стихий Вкуса</h2>
                <div className="home-wave-container">
                    
                    <Link to="/catalog" className="home-wave-item color-terra">
                        <div className="wave-bg-color"></div>
                        <img src="https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?q=80&w=800&auto=format&fit=crop" className="home-wave-bg-img" alt="Сенча" />
                        <div className="home-wave-content">
                            <h3 className="home-wave-heading">Тепло</h3>
                            <p className="home-wave-subheading">Burnt Orange</p>
                        </div>
                    </Link>

                    <Link to="/catalog" className="home-wave-item color-olive">
                        <div className="wave-bg-color"></div>
                        <img src="https://images.unsplash.com/photo-1515816506163-49038e255b6e?q=80&w=800&auto=format&fit=crop" className="home-wave-bg-img" alt="Матча" />
                        <div className="home-wave-content">
                            <h3 className="home-wave-heading">Шелк</h3>
                            <p className="home-wave-subheading">Olive Silk</p>
                        </div>
                    </Link>

                    <Link to="/catalog" className="home-wave-item color-charcoal">
                        <div className="wave-bg-color"></div>
                        <img src="https://images.unsplash.com/photo-1597481499750-3e6b22637e12?q=80&w=800&auto=format&fit=crop" className="home-wave-bg-img" alt="Гёкуро" />
                        <div className="home-wave-content">
                            <h3 className="home-wave-heading">Тень</h3>
                            <p className="home-wave-subheading">Charcoal</p>
                        </div>
                    </Link>

                    <Link to="/catalog" className="home-wave-item color-clay">
                        <div className="wave-bg-color"></div>
                        <img src="https://images.unsplash.com/photo-1576092768241-dec231844f66?q=80&w=800&auto=format&fit=crop" className="home-wave-bg-img" alt="Ходзича" />
                        <div className="home-wave-content">
                            <h3 className="home-wave-heading">Глина</h3>
                            <p className="home-wave-subheading">Natural Clay</p>
                        </div>
                    </Link>

                    <Link to="/catalog" className="home-wave-item color-mist">
                        <div className="wave-bg-color"></div>
                        <img src="https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?q=80&w=800&auto=format&fit=crop" className="home-wave-bg-img" alt="Туман" />
                        <div className="home-wave-content">
                            <h3 className="home-wave-heading">Эфир</h3>
                            <p className="home-wave-subheading">Mist Grey</p>
                        </div>
                    </Link>

                </div>
            </section>

            <section className="section-layered-art">
                <div className="layered-wrapper">
                    
                    <div className="layered-visual">
                        <div className="geometric-shape shape-dark"></div> 
                        <img src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=1000&auto=format&fit=crop" alt="Японский чай" className="floating-image" />
                    </div>

                    <div className="layered-content">
                        <h4 className="layered-subtitle">ФИЛОСОФИЯ БАЛАНСА</h4>
                        <h2 className="layered-title">ЛЕКАРСТВО И ЯД</h2>
                        <p className="layered-desc">
                            В японской культуре чай — это зеркало души. Грань между пользой и вредом не в самом листе, а в уважении к нему. 
                            Мы следуем древним трактатам: только чистая вода, верная температура и спокойный ум превращают напиток в эликсир жизни. 
                            Без ритуала даже золото становится пылью.
                        </p>
                    </div>

                </div>
            </section>


            <section className="section-ceramic-dark">
                <div className="ceramic-content">
                    <div className="ceramic-text-block">
                        <h3 className="ceramic-title">Душа Материи</h3>
                        <p className="ceramic-desc">
                            «Там, где глина встречается с творчеством, рождается история. 
                            Каждая чаша хранит тепло рук мастера, каждый изгиб — это застывшее движение. 
                            Это не просто посуда, это сосуд для вашего спокойствия.»
                        </p>
                    </div>
                    <div className="ceramic-image-block">
                        <img src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=1000&auto=format&fit=crop" alt="Керамическая чаша" />
                    </div>
                </div>
            </section>


            <section className="section-layered-art">
                <div className="layered-wrapper">
                    
                    <div className="layered-visual">
                        <div className="geometric-shape"></div> <img src="https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?q=80&w=1000&auto=format&fit=crop" alt="Mugs and Cups" className="floating-image" />
                    </div>
                    
                    <div className="layered-content">
                        <h4 className="layered-subtitle">ЭСТЕТИКА</h4>
                        <h2 className="layered-title">ФОРМА ТИШИНЫ</h2>
                        <p className="layered-desc">
                            Вдохновленная песком дзен-садов. Шершавая текстура напоминает о земле, 
                            а идеальная форма помогает сосредоточиться на моменте "здесь и сейчас".
                            Каждый предмет уникален, как и каждый момент чаепития.
                        </p>
                    </div>

                </div>
            </section>
        </main>
    );
};

export default Home;