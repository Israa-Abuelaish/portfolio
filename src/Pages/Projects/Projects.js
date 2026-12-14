
import React from 'react';
import { Link } from 'react-router-dom';
import './Projects.css';

export default function Projects() {

    const projects = [
        {
            id: 1,
            title: 'LA7EK 7ALAK',
            category: 'Back-End Development',
            description:
                'A platform that connects local stores with customers through limited-time offers and discounts. It helps users discover nearby deals, follow their favorite stores, and stay updated with the latest promotions.',
            technologies: ['Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'bcrypt'],
            image: `${process.env.PUBLIC_URL}/images/lahe7 hala7.jpeg`,
            imagePosition: 'center',
            imageFit: 'cover',
            github: '',
            demo: ''
        },
        {
            id: 2,
            title: 'Modern Admin Dashboard',
            category: 'Front-End Development',
            description:
                'A clean and graceful Admin Dashboard for User & Product Management built with HTML, CSS, and Vanilla JS.',
            technologies: ['HTML', 'CSS', 'JavaScript'],
            image: `${process.env.PUBLIC_URL}/images/modern-admin-dashboard.webp`,
            imagePosition: 'center',
            imageFit: 'cover',
            github: 'https://github.com/Israa-Abuelaish/Modern-Admin-Dashboard',
            demo: 'https://israa-abuelaish.github.io/Modern-Admin-Dashboard/'
        },
        {
            id: 3,
            title: 'Beauty Salon',
            category: 'Front-End Development',
            description:
                'A responsive beauty salon web project showcasing skin and hair care, occasion makeup services (weddings, parties, fashion, and photo shoots), appointment booking, and offer subscriptions.',
            technologies: ['HTML', 'CSS'],
            image: `${process.env.PUBLIC_URL}/images/beauty salon.webp`,
            imagePosition: 'center',
            imageFit: 'cover',
            github: 'https://github.com/Israa-Abuelaish/Beauty-Salon',
            demo: 'https://israa-abuelaish.github.io/Beauty-Salon/'
        },

        {
            id: 4,
            title: 'Sweet Hub',
            category: 'UX-UI Design',
            description:
                'Sweet Hub is a UI/UX design project for an online dessert ordering store. It provides a simple and engaging shopping experience, allowing users to explore desserts, browse product details, and place orders through an intuitive interface. Designed using Figma, with a focus on visual consistency, usability, and user experience.',
            technologies: ['Figma'],
            image: `${process.env.PUBLIC_URL}/images/sweet-hub.png`,
            imagePosition: 'center',
            imageFit: 'contain',
            github: '',
            demo: ''
        }
    ];

    return (
        <main className="projects-page" dir="ltr">

            {/* Page Header */}
            <section className="projects-header">
                <span className="projects-eyebrow">
                    MY CREATIVE WORK
                </span>

                <h1>
                    My <span>Projects</span>
                </h1>

                <p>
                    A collection of projects that reflect my learning journey,
                    creativity, and passion for technology.
                </p>
            </section>

            {/* Projects Introduction */}
            <section className="projects-intro">
                <div className="projects-intro-container">

                    <div className="projects-intro-content">
                        <span className="projects-small-title">
                            WHAT I'VE BUILT
                        </span>

                        <h2>
                            Turning ideas into
                            <span> digital experiences.</span>
                        </h2>

                        <p>
                            Every project is an opportunity to learn something new,
                            explore different technologies, and improve my
                            development skills. Here are some of the projects
                            I've worked on throughout my journey.
                        </p>
                    </div>

                    <div className="projects-intro-decoration">
                        <img
                            src={`${process.env.PUBLIC_URL}/images/programming-workspace.jpg`}
                            alt="Programming and web development dashboard"
                            className="projects-decoration-image"
                        />
                        <span className="projects-decoration-overlay">
                            {'</>'} &nbsp; DEVELOP. CREATE.
                        </span>
                    </div>

                </div>
            </section>

            {/* Projects Gallery */}
            <section className="projects-gallery">
                <div className="projects-container">

                    <div className="projects-section-heading">
                        <span className="projects-small-title">
                            EXPLORE MY WORK
                        </span>

                        <h2>
                            Featured <span>Projects</span>
                        </h2>

                        <p>
                            A closer look at some of my development work.
                        </p>
                    </div>

                    <div className="projects-grid">

                        {projects.map((project) => (
                            <article className="project-card" key={project.id}>

                                {/* Project Image */}
                                <div className="project-image-wrapper">

                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="project-image"
                                        loading="lazy"
                                        style={{
                                            objectFit: project.imageFit,
                                            objectPosition: project.imagePosition
                                        }}
                                    />

                                    <span className="project-category">
                                        {project.category}
                                    </span>

                                </div>

                                {/* Project Information */}
                                <div className="project-content">

                                    <div className="project-title-row">
                                        <h3>{project.title}</h3>
                                        <span className="project-id">
                                            0{project.id}
                                        </span>
                                    </div>

                                    <p className="project-description">
                                        {project.description}
                                    </p>

                                    {/* Technologies */}
                                    <div className="project-technologies">
                                        {project.technologies.map((tech) => (
                                            <span className="project-tech" key={tech}>
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Project Links */}
                                    <div className="project-links">

                                        {project.github ? (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="project-link github-link"
                                            >
                                                GitHub <span>↗</span>
                                            </a>
                                        ) : (
                                            <span className="project-link disabled-link">
                                                GitHub <span>↗</span>
                                            </span>
                                        )}

                                        {project.demo ? (
                                            <a
                                                href={project.demo}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="project-link demo-link"
                                            >
                                                Live Demo <span>↗</span>
                                            </a>
                                        ) : (
                                            <span className="project-link disabled-link">
                                                Live Demo <span>↗</span>
                                            </span>
                                        )}

                                    </div>

                                </div>
                            </article>
                        ))}

                    </div>

                </div>
            </section>

            {/* Closing Section */}
            <section className="projects-closing">
                <div className="projects-closing-container">

                    <span className="projects-small-title">
                        MORE TO COME
                    </span>

                    <h2>
                        This is only the
                        <span> beginning.</span>
                    </h2>

                    <p>
                        I'm always working on new ideas, exploring technologies,
                        and building projects that help me grow as a developer.
                    </p>

                    <Link to="/contact" className="projects-contact-btn">
                        Let's Work Together <span>↗</span>
                    </Link>

                </div>
            </section>

        </main>
    );
}
