import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

export default function About() {
    return (
        <main className="about-page" dir="ltr">

            {/* Page Header */}
            <section className="about-header">
                <span className="about-eyebrow">GET TO KNOW ME</span>
                <h1>About <span>Me</span></h1>
                <p>A little introduction about who I am and what I do.</p>
            </section>

            {/* About Content */}
            <section className="about-main">
                <div className="about-container">

                    <div className="about-image-wrapper">
                        <div className="about-image-decoration"></div>

                        <div className="about-image">
                            <img
                                src={`${process.env.PUBLIC_URL}/images/profile.jpeg`}
                                alt="ISRAA ABUELAISH
"
                            />
                        </div>

                        <div className="about-image-caption">
                            <span>ISRAA ABUELAISH
                            </span>
                        </div>
                    </div>

                    <div className="about-content">

                        <span className="about-small-title">
                            WHO I AM
                        </span>

                        <h2>
                            A passionate learner,
                            <span> exploring the world of technology.</span>
                        </h2>

                        <p>I'm Israa Abuelaish, a Full-Stack Developer and Network Engineer passionate about technology and building innovative digital solutions. My expertise and interests span across front-end and back-end development, software engineering, and computer networking.</p>

                        <p>I enjoy working with different technologies to design and develop responsive web applications, create efficient back-end systems, and explore solutions to real-world challenges. I’m particularly interested in understanding how technology works behind the scenes and how different systems come together to deliver seamless digital experiences.</p>

                        <p>I’m driven by curiosity, creativity, and continuous learning. I always strive to expand my technical knowledge, improve my problem-solving skills, and take on new challenges that allow me to grow professionally and create meaningful impact through technology.</p>



                        {/* <p>
                            Hello! I'm ISRAA ABUELAISH
                            , an Information Technology
                            student in my final year of university. I'm passionate
                            about programming, web development, and exploring
                            innovative technologies.
                        </p>

                        <p>
                            Throughout my academic journey, I've developed a strong
                            foundation in programming, databases, networking, and
                            software development. I enjoy learning new skills,
                            solving problems, and transforming ideas into practical
                            digital experiences.
                        </p>

                        <p>
                            I'm particularly interested in software development
                            and artificial intelligence, and I'm always looking
                            for opportunities to grow, learn, and challenge myself.
                        </p> */}

                        <Link to="/contact" className="about-contact-btn">
                            Let's Connect <span>↗</span>
                        </Link>

                    </div>

                </div>
            </section>

            {/* Personal Highlights */}
            <section className="about-highlights">
                <div className="highlights-container">

                    <div className="highlight-heading">
                        <span className="about-small-title">MY JOURNEY</span>
                        <h2>What Drives <span>Me</span></h2>
                        <p>
                            The interests and values that shape my journey
                            in technology.
                        </p>
                    </div>

                    <div className="highlights-grid">

                        <div className="highlight-card">
                            <span className="highlight-number">01</span>
                            <div className="highlight-icon">⌘</div>
                            <h3>Programming</h3>
                            <p>
                                I enjoy writing code, solving problems, and
                                building useful software solutions.
                            </p>
                        </div>

                        <div className="highlight-card">
                            <span className="highlight-number">02</span>
                            <div className="highlight-icon">✧</div>
                            <h3>Web Development</h3>
                            <p>
                                I love creating modern, responsive, and
                                user-friendly web experiences.
                            </p>
                        </div>

                        <div className="highlight-card">
                            <span className="highlight-number">03</span>
                            <div className="highlight-icon">✳</div>
                            <h3>Artificial Intelligence</h3>
                            <p>
                                I'm curious about intelligent technologies
                                and how they can solve real-world challenges.
                            </p>
                        </div>

                        <div className="highlight-card">
                            <span className="highlight-number">04</span>
                            <div className="highlight-icon">🌐</div>
                            <h3>Networking</h3>
                            <p>
                                I'm interested in computer networks, network
                                infrastructure, and understanding how devices
                                communicate and connect.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Closing Section */}
            <section className="about-quote">
                <div className="quote-container">
                    {/* <span className="quote-mark">“</span> */}
                    <h2>
                        Every step is an opportunity
                        <span> to learn something new.</span>
                    </h2>
                    <p>Learning today. Creating tomorrow.</p>
                </div>
            </section>

        </main>
    );
}
