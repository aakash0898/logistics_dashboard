import React, { useState, useEffect } from 'react';

const Header = () => {
    const [isSticky, setIsSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsSticky(window.scrollY > 100);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            {/* Top Bar */}
            {/* <div className="top-bar">
                <div className="container top-bar-container">
                    <div className="contact-info">
                        <span><i className="fas fa-phone-alt"></i> +1 (555) 123-4567</span>
                        <span><i className="fas fa-envelope"></i> info@example.com</span>
                    </div>
                    <div className="social-icons">
                        <a href="#"><i className="fab fa-facebook-f"></i></a>
                        <a href="#"><i className="fab fa-twitter"></i></a>
                        <a href="#"><i className="fab fa-linkedin-in"></i></a>
                        <a href="#"><i className="fab fa-instagram"></i></a>
                    </div>
                </div>
            </div> */}

            {/* Main Header */}
            <header className={`main-header ${isSticky ? 'sticky' : ''}`}>
                <div className="container">
                    <nav className="navbar">
                        {/* Logo */}
                        <a href="#" className="navbar-brand">
                            <div className="logo-placeholder">
                                <i className="fas fa-cube"></i> OneMyl
                            </div>
                        </a>

                        {/* Navigation Menu */}
                        <ul className="navbar-nav">
                            {/* <li><a href="#" className="nav-link active">Home</a></li> */}
                            <li><a href="#" className="nav-link">About</a></li>
                            <li><a href="#" className="nav-link">Contact</a></li>
                            <li><a href="#" className="nav-link">Services</a></li>
                            <li><a href="#" className="nav-link">Tracking</a></li>
                        </ul>

                        {/* Login Button */}
                        <div className="header-actions">
                            <button className="btn-login">Login</button>
                        </div>
                    </nav>
                </div>
            </header>
        </>
    );
};

export default Header;
