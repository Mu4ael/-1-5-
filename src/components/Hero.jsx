import React from 'react';
import '../styles/Hero.scss';

const Hero = () => {
    return (
        <section className="hero">
            <div className="card-container">
                <img
                    src="/icons/bg with shoe edited in photoshop.svg"
                    alt="Background"
                    className="hero-bg"
                />

                <header className="header">
                    <div className="left-icons">
                        <img src="/icons/jumpman-seeklogo.com 1.svg" alt="Jumpman Icon" />
                        <img src="/icons/Logo_NIKE 1.svg" alt="Nike Logo" />
                    </div>

                    <nav className="nav">
                        <a href="#">H O M E</a>
                        <a href="#">M A N</a>
                        <a href="#">W O M A N</a>
                        <a href="#">K I D S</a>
                        <a href="#">S A L E</a>
                    </nav>

                    <div className="right-icons">
                        <img src="/icons/Group (2).svg" alt="Icon" />
                        <img src="/icons/dashicons_cart.svg" alt="Cart" />
                        <img src="/icons/avatar.svg" alt="Avatar" />
                    </div>
                </header>

                <div className="hero-content">
                    <div className="price">
                        <span>134$</span>
                        <h1>
                            J O R D A N
                            <br />
                            <strong>J U M P M A N 2021 PF</strong>
                        </h1>
                        <span className="exclusive">exclusive</span>
                    </div>

                    <div className="inspiration">
                        <span>I N S P I R A T I O N</span>
                        <p>
                            Inspired by the design of the latest Air Jordan game shoe,
                            <br />
                            the Jordan Jumpman 2021 helps up-and-coming players
                            <br />
                            level up their game.
                        </p>
                    </div>

                    <div className="bottom-row">
                        <div className="colors">
                            <p>CHOOSE COLOR:</p>
                            <div className="color-boxes">
                                <img src="/icons/Untitled-2.svg" alt="Color 1" />
                                <img src="/icons/neon green.svg" alt="Color 2" />
                                <img src="/icons/red.svg" alt="Color 3" />
                            </div>
                        </div>

                        <div className="buttons">
                            <button className="add">ADD TO CART</button>
                            <button className="buy">BUY NOW</button>
                        </div>
                    </div>
                </div>

                <div className="navtoch">
                    <img src="/icons/navigation bar.svg" alt="Navigation Dots" />
                </div>
            </div>
        </section>
    );
};

export default Hero;
