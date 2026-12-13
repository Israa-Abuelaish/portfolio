
import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Nav.css';

export default function Nav() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    const navItems = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Resume', path: '/resume' },
        { name: 'Projects', path: '/projects' },
        { name: 'Contact', path: '/contact' }
    ];

    return (
        <nav className="main-navbar">
            <div className="nav-container">

                <Link to="/" className="nav-logo" onClick={closeMenu}>
                    Israa Abuelaish<span>.</span>
                </Link>

                <button
                    className="menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
                    {navItems.map((item) => (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                end={item.path === '/'}
                                onClick={closeMenu}
                                className={({ isActive }) =>
                                    isActive ? 'active-link' : ''
                                }
                            >
                                {item.name}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                <Link
                    to="/contact"
                    className="nav-contact"
                >
                    Let's Talk <span>↗</span>
                </Link>

            </div>
        </nav>
    );
}
