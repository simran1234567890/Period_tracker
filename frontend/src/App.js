import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import RegisterPage1 from './components/RegisterPage1';
import RegisterPage2 from './components/RegisterPage2';
import DashboardPage from './components/DashboardPage';
import './styles/main.css';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage1 />} />
                <Route path="/register/step2" element={<RegisterPage2 />} />
                <Route path="/dashboard" element={<DashboardPage />} />
            </Routes>
        </Router>
    );
}

export default App; 