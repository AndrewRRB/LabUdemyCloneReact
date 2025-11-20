// components/Hero.jsx

import React from 'react';

const Hero = ({ content }) => {
    return (
        <section className="hero-section">
            <div className="hero-image-container">
                {content.image} 
            </div>
            <div className="hero-box">
                <h1>{content.title}</h1>
                <p>{content.subtitle}</p>
                <div className="search-box-mobile">
                    <input type="text" placeholder="What do you want to learn?" />
                </div>
            </div>
        </section>
    );
};

export default Hero;