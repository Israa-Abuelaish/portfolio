
import React from 'react';
import { Link } from 'react-router-dom';
import './Resume.css';

const skillGroups = [
    {
        title: 'Programming Languages',
        skills: ['Java', 'Python']
    },
    {
        title: 'Web Development',
        skills: [
            'HTML', 'CSS', 'JavaScript', 'PHP',
            'Laravel', 'Node.js', 'Express.js', 'REST APIs'
        ]
    },
    {
        title: 'Machine Learning & Data',
        skills: ['Machine Learning', 'Data Preprocessing']
    },
    {
        title: 'Databases',
        skills: ['MySQL', 'PostgreSQL', 'Prisma ORM', 'Supabase']
    },
    {
        title: 'Networking',
        skills: [
            'Cisco Packet Tracer', 'GNS3', 'Routing & Switching',
            'OSPF', 'EIGRP', 'VLANs', 'STP'
        ]
    },
    {
        title: 'Embedded Systems',
        skills: ['Arduino', 'Arduino IDE', 'Proteus']
    },
    {
        title: 'Design',
        skills: ['Figma', 'UI/UX Design', 'Wireframing', 'Prototyping']
    },
    {
        title: 'Tools',
        skills: ['Git/GitHub', 'VS Code', 'Ubuntu', 'Postman']
    }
];

const experiences = [
    {
        role: 'Student Ambassador',
        company: 'Flasha Company',
        location: 'Jordan',
        date: 'August 2026 – Present',
        description: [
            'Represent the company among university students and promote its services and programs.',
            'Engage with the student community to raise awareness and support outreach activities.'
        ]
    },
    {
        role: 'Back-End Development Intern',
        company: 'Taqat',
        location: 'Gaza, Palestine',
        date: 'July 2026 – December 2026',
        description: [
            'Develop server-side applications and RESTful APIs using Node.js and Express.js.',
            'Work with PostgreSQL databases and test APIs using Postman.',
            'Use Git/GitHub for version control and team collaboration.'
        ]
    },
    {
        role: 'Information Systems Intern',
        company: 'AWDA Hospital',
        location: 'Gaza, Palestine',
        date: 'August 2026 – September 2026',
        description: [
            'Maintained and repaired computers and printers.',
            'Supported the maintenance and troubleshooting of network infrastructure.'
        ]
    },
    {
        role: 'Front-End Development Intern',
        company: 'Code Center for Training and Development',
        location: 'Gaza, Palestine',
        date: 'March 2026 – June 2026',
        description: [
            'Built web pages and user interfaces using HTML, CSS, and JavaScript.',
            'Used Git/GitHub for version control.'
        ]
    }
];

const projects = [
    {
        name: 'MediMatch',
        type: 'Graduation Project',
        status: 'In Development',
        subtitle: 'AI-Powered Web Platform',
        technologies: ['HTML', 'CSS', 'JavaScript', 'AI Chatbot'],
        description:
            'Developing a web platform with an AI chatbot that understands patient requests and matches them with suitable doctors by specialty, location, fees, availability, and ratings.'
    },

    {
        name: 'La7ek 7alak',
        type: 'Back-End Development',
        status: 'In Development',
        subtitle: 'Back-End Project',
        technologies: ['Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'bcrypt'],
        description:
            'LA7EQ is a local offers platform that connects customers with nearby stores through limited-time deals and 24-hour stories. It allows users to explore offers, follow favorite stores, save deals, and receive notifications. Built using React.js, Flutter, Node.js, Express.js, Prisma, and PostgreSQL/Supabase.',
        link: ''
    },
    {
        name: 'Admin Dashboard',
        type: 'Front-End Development',
        status: 'March 2026',
        subtitle: 'Web Application',
        technologies: ['HTML', 'CSS', 'JavaScript'],
        description:
            'A clean and graceful Admin Dashboard for User & Product Management built with HTML, CSS, and Vanilla JS.',
        link: ''
    },
    {
        name: 'Beaty Center',
        type: 'Front-End Development',
        status: 'February 2026',
        subtitle: 'Web Application',
        technologies: ['HTML', 'CSS'],
        description:
            'A responsive beauty salon web project showcasing skin and hair care, occasion makeup services (weddings, parties, fashion, and photo shoots), appointment booking, and offer subscriptions.',
        link: ''
    },
    {
        name: 'Sweet Hub',
        type: 'UX/UI Design',
        status: '2024',
        subtitle: 'User Interface Design',
        technologies: ['Figma', 'Wireframing', 'Prototyping'],
        description:
            'Sweet Hub is a UI/UX design project for an online dessert ordering store. It provides a simple and engaging shopping experience, allowing users to explore desserts, browse product details, and place orders through an intuitive interface. Designed using Figma, with a focus on visual consistency, usability, and user experience.',
        link: ''
    },
    {
        name: 'Fire Alarm System',
        type: 'Embedded Systems',
        status: '2022',
        subtitle: 'Arduino Uno Project',
        technologies: ['Arduino Uno', 'Arduino IDE', 'Proteus'],
        description:
            'Designed and simulated an Arduino Uno-based fire alarm system using Proteus for circuit design and simulation. Programmed the control logic in Arduino IDE to detect fire conditions and trigger alarm alerts.'
    }

];

const certifications = [
    'Front-End Development Experience Certificate',
    'Vocational Training Certificate in Back-End Development'
];

const trainingCourses = [
    'Entrepreneurship',
    'Training of Trainers (TOT)',
    'Digital Marketing',
    'Project Coordination',
    'CV Preparation',
    'AI-Generated Design',
    'ICDL'
];

const workshops = [
    'Problem Analysis',
    'Introduction to Web and Mobile Development'
];

function SectionTitle({ number, children }) {
    return (
        <div className="resume-section-title">
            <span className="resume-section-number">{number}</span>
            <h2>{children}</h2>
        </div>
    );
}

export default function Resume() {
    return (
        <main className="resume-page">
            <div className="resume-container">

                {/* Page Header */}
                <header className="resume-header">
                    <span className="resume-eyebrow">
                        MY PROFESSIONAL PROFILE
                    </span>

                    <h1>
                        Resume<span>.</span>
                    </h1>

                    <p>
                        My education, professional experience, technical skills,
                        and projects — all in one place.
                    </p>

                    <div className="resume-header-line"></div>
                </header>

                {/* Professional Profile */}
                <section className="resume-summary">
                    <div className="resume-summary-label">
                        <span className="resume-summary-icon">✦</span>
                        <span>PROFILE</span>
                    </div>

                    <div className="resume-summary-content">
                        <h2>Network and Mobile Phone Technology Student</h2>

                        <p>
                            Final-year Network and Mobile Phone Technology student with practical
                            experience in front-end and back-end development,
                            information systems, and networking. Interested in
                            building useful technology solutions and developing
                            skills in software engineering, machine learning,
                            and modern web technologies.
                        </p>
                    </div>
                </section>

                {/* Professional Experience */}
                <section className="resume-section">
                    <SectionTitle number="01">
                        Professional Experience
                    </SectionTitle>

                    <div className="resume-timeline">
                        {experiences.map((item, index) => (
                            <article className="resume-timeline-item" key={index}>
                                <span className="resume-timeline-dot"></span>

                                <div className="resume-experience-top">
                                    <div>
                                        <h3>{item.role}</h3>

                                        <p className="resume-company">
                                            {item.company} · {item.location}
                                        </p>
                                    </div>

                                    <span className="resume-date">
                                        {item.date}
                                    </span>
                                </div>

                                <ul className="resume-bullet-list">
                                    {item.description.map((point, pointIndex) => (
                                        <li key={pointIndex}>{point}</li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Education */}
                <section className="resume-section">
                    <SectionTitle number="02">
                        Education
                    </SectionTitle>

                    <div className="resume-education-list">
                        <article className="resume-education-card">
                            <div className="resume-education-marker">
                                <span>✦</span>
                            </div>

                            <div className="resume-education-content">
                                <div className="resume-education-top">
                                    <span className="resume-education-label">
                                        BACHELOR'S DEGREE
                                    </span>

                                    <span className="resume-education-date">
                                        4-Year Academic Program
                                    </span>
                                </div>

                                <h3>
                                    Bachelor's Degree in Network and Mobile Phone Technology
                                </h3>

                                <p className="resume-university">
                                    Al-Aqsa University · Gaza, Palestine
                                </p>

                                <p className="resume-education-description">
                                    Currently in the final year of a four-year bachelor's
                                    degree, developing academic and practical knowledge
                                    in programming, web development, databases, networking,
                                    cybersecurity, and artificial intelligence.
                                </p>

                                <div className="resume-education-tags">
                                    <span>Network and Mobile Phone Technology</span>
                                    <span>Software Development</span>
                                    <span>Computer Science</span>
                                </div>
                            </div>
                        </article>
                    </div>
                </section>

                {/* Technical Skills */}
                <section className="resume-section">
                    <SectionTitle number="03">
                        Technical Skills
                    </SectionTitle>

                    <div className="resume-skills-grid">
                        {skillGroups.map((group, index) => (
                            <article className="resume-skill-card" key={index}>
                                <h3>{group.title}</h3>

                                <div className="resume-skill-tags">
                                    {group.skills.map((skill, skillIndex) => (
                                        <span key={skillIndex}>{skill}</span>
                                    ))}
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Projects */}
                <section className="resume-section">
                    <SectionTitle number="04">
                        Projects
                    </SectionTitle>

                    <div className="resume-projects-grid">
                        {projects.map((project, index) => (
                            <article className="resume-project-card" key={index}>
                                <div className="resume-project-top">
                                    <span className="resume-project-type">
                                        {project.type}
                                    </span>

                                    {project.status && (
                                        <span className="resume-project-status">
                                            {project.status}
                                        </span>
                                    )}
                                </div>

                                <h3>{project.name}</h3>

                                <p className="resume-project-subtitle">
                                    {project.subtitle}
                                </p>

                                <p className="resume-project-description">
                                    {project.description}
                                </p>

                                <div className="resume-project-tech">
                                    {project.technologies.map((technology, techIndex) => (
                                        <span key={techIndex}>{technology}</span>
                                    ))}
                                </div>

                                {project.link && (
                                    <a
                                        className="resume-project-link"
                                        href={project.link}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        View Project <span>↗</span>
                                    </a>
                                )}
                            </article>
                        ))}
                    </div>
                </section>



                {/* Certifications & Training */}
                <section className="resume-section">
                    <SectionTitle number="05">
                        Certifications & Training
                    </SectionTitle>

                    <div className="resume-training-grid">
                        <div className="resume-training-block">
                            <h3>Certificates</h3>

                            <ul className="resume-bullet-list">
                                {certifications.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="resume-training-block">
                            <h3>Training Courses</h3>

                            <div className="resume-training-tags">
                                {trainingCourses.map((item, index) => (
                                    <span key={index}>{item}</span>
                                ))}
                            </div>
                        </div>

                        <div className="resume-training-block resume-workshops">
                            <h3>Workshops</h3>

                            <ul className="resume-bullet-list">
                                {workshops.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Languages */}
                <section className="resume-section">
                    <SectionTitle number="06">
                        Languages
                    </SectionTitle>

                    <div className="resume-languages">
                        <div className="resume-language">
                            <div>
                                <h3>Arabic</h3>
                                <span>Native</span>
                            </div>

                            <span className="resume-language-level">
                                Native
                            </span>
                        </div>

                        <div className="resume-language">
                            <div>
                                <h3>English</h3>
                                <span>Upper-Intermediate</span>
                            </div>

                            <span className="resume-language-level">
                                B2
                            </span>
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <section className="resume-cta">
                    <span>LET'S CONNECT</span>

                    <h2>
                        Have a project or opportunity in mind?
                    </h2>

                    <p>
                        I'd love to connect and explore how we can work together.
                    </p>

                    <Link to="/contact">
                        Get In Touch <span>↗</span>
                    </Link>
                </section>

            </div>
        </main>
    );
}
