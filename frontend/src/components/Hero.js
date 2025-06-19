import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="hero-container">
            <div className="hero-text">
                <h1>Your Body's Natural Rhythm, <span className="highlight">Simplified</span></h1>
                <p>
                    Experience personalized AI-powered guidance that adapts to your unique cycle. 
                    Get tailored recommendations for nutrition, exercise, and productivity that work with your body, not against it.
                </p>
                <Link to="/login" className="cta-button">Start Your Journey →</Link>
            </div>
            <div className="hero-image">
                <img src="/images/my_rhythm_hero.jpg" alt="Woman illustrating hormonal health with cycles" />
            </div>
        </section>
    );
};

export default Hero; 