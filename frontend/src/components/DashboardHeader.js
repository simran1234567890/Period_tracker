import React from 'react';
import { Link } from 'react-router-dom';

const DashboardHeader = ({ userName, currentDate }) => {
    return (
        <header className="dashboard-header">
            <div className="logo">
                <Link to="/">
                    <img src="/images/my_rhythm_logo.png" alt="MyRhythm Logo" className="logo-image" />
                </Link>
            </div>
            <div className="dashboard-header-info">
                <span className="greeting">Hi, {userName}!</span>
                <span className="current-date">{currentDate}</span>
            </div>
            {/* Optional: User profile icon */}
            {/* <div className="user-profile">
                <i className="fas fa-user-circle"></i>
            </div> */}
        </header>
    );
};

export default DashboardHeader; 