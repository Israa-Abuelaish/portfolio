
import React from 'react';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="main-footer">
            <a href="#home" className="footer-logo">
                Israa Abuelaish<span>.</span>
            </a>

            <p>
                Designed & Developed with care.
            </p>

            <div className="footer-line"></div>

            <small>
                © {new Date().getFullYear()} Israa Abuelaish.
                All Rights Reserved.
            </small>
        </footer>
    );
}
