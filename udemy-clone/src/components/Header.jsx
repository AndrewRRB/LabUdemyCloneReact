// components/Header.jsx

import React from 'react';

const Header = ({ navLinks }) => {
    // Note: Search bar, Logo, and cart components are omitted for brevity,
    // but should be included for a complete implementation.

    return (
        <header className="main-header">
            <div className="header-content">
                <a href="/" className="logo">Udemy</a>
                <div className="category-browse">Category</div> {/* Should be a dropdown */}
                <div className="search-bar">
                    <input type="text" placeholder="Search for anything" />
                </div>
                <nav className="nav-links">
                    {navLinks.map(link => (
                        <a key={link.id} href={link.href}>{link.label}</a>
                    ))}
                </nav>
                <div className="auth-buttons">
                    <button className="btn login-btn">Log In</button>
                    <button className="btn signup-btn">Sign Up</button>
                </div>
            </div>
        </header>
    );
};

export default Header;