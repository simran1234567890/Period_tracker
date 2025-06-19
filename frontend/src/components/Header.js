import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header className="header">
            <div className="logo">
                <img src="/images/my_rhythm_logo.png" alt="MyRhythm Logo" className="logo-image" />
            </div>
            <nav>
                <ul className="nav-links">
                    <li><a href="#about-us">About Us</a></li>
                    <li><a href="#features">Features</a></li>
                    <li><a href="#how-it-works">How It Works</a></li>
                    <li><a href="#integrations">Integrations</a></li>
                    <li className="nav-action-item"><Link to="/login">Login</Link></li>
                    <li><Link to="/register">Register</Link></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;