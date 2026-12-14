
import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
    return (
        <main className="home-page" dir="ltr">

            <section className="home-hero">
                <div className="home-container">

                    <div className="hero-content">

                        <span className="hero-eyebrow">
                            <span className="eyebrow-line"></span>
                            WELCOME TO MY PORTFOLIO
                        </span>

                        <h1 className="hero-title">
                            Hello, I'm
                            <span> Israa Abuelaish</span>
                        </h1>

                        <h2 className="hero-subtitle">
                            Full-Stack Developer | Network Engineer

                        </h2>

                        <p className="hero-description">
                            I’m passionate about building modern web applications and exploring innovative technologies. I enjoy combining software development and networking to create practical, efficient, and user-friendly digital solutions.

                            {/* I'm passionate about technology, programming, and creating
                            meaningful digital experiences. I enjoy learning new
                            technologies and turning ideas into practical solutions. */}
                        </p>

                        <div className="hero-buttons">
                            <Link to="/projects" className="hero-btn primary-btn-home">
                                Explore My Work
                                <span>↗</span>
                            </Link>

                            <Link to="/contact" className="hero-btn outline-btn-home">
                                Get In Touch
                            </Link>
                        </div>

                        <div className="hero-social">
                            <span>FOLLOW ME</span>
                            <a href="https://github.com/" target="_blank" rel="noreferrer">
                                GitHub ↗
                            </a>
                            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                                LinkedIn ↗
                            </a>
                        </div>

                    </div>


                    <div className="hero-visual">
                        <div className="portrait-backdrop"></div>

                        <div className="portrait-frame">
                            <img
                                src={`${process.env.PUBLIC_URL}/images/profile.jpeg`}
                                alt="Portrait of Israa Abuelaish"
                                className="hero-profile-image"
                            />
                        </div>

                        <div className="portrait-label">
                            <span className="portrait-label-line"></span>
                            <span>ISRAA ABUELAISH</span>
                        </div>

                        <span className="portrait-decoration">✳</span>
                    </div>


                </div>

                <div className="hero-bottom">
                    <span>SCROLL TO DISCOVER</span>
                    <span className="scroll-line"></span>
                </div>

            </section>

            <section className="home-intro">
                <div className="intro-container">

                    <div className="intro-heading">
                        <span className="section-eyebrow">A LITTLE ABOUT ME</span>
                        <h2>
                            Building my path in
                            <span> technology.</span>
                        </h2>
                    </div>

                    <p className="intro-description">

                        I believe technology is more than just writing code; it's about creating ideas, solving problems, and making a positive impact. I'm always looking for new opportunities to learn, experiment with different technologies, and turn challenges into meaningful solutions. Every project is a new opportunity to grow, create, and make a difference.


                        {/* Currently completing my Bachelor's degree in Information
                        Technology, with a growing interest in web development,
                        software engineering, and artificial intelligence.
                        I'm excited to keep exploring, creating, and improving
                        my skills through real-world projects. */}
                    </p>

                    <Link to="/about" className="intro-link">
                        More About Me <span>↗</span>
                    </Link>

                </div>
            </section>

        </main>
    );
}
