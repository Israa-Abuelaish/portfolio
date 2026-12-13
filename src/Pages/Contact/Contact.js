
import React, { useState } from 'react';
import './Contact.css';

const contactInfo = [
    {
        icon: '✉',
        title: 'Email Address',
        value: 'israaabuelaish04@gmail.com',
        link: 'mailto:israaabuelaish04@gmail.com'
    },
    {
        icon: '⌖',
        title: 'Location',
        value: 'Gaza, Palestine',
        link: null
    },
    {
        icon: '⌘',
        title: 'GitHub',
        value: 'Explore my repositories',
        link: 'https://github.com/Israa-Abuelaish'
    },
    {
        icon: 'in',
        title: 'LinkedIn',
        value: 'Connect with me',
        link: 'https://www.linkedin.com/in/israa-abuelaish-a923a8388'
    }
];

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const recipient = 'israaabuelaish04@gmail.com';

        const emailBody = `
Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}
    `;

        const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(
            formData.subject
        )}&body=${encodeURIComponent(emailBody)}`;

        window.location.href = mailtoLink;
    };

    return (
        <main className="contact-page">
            <div className="contact-container">

                {/* Header */}
                <header className="contact-header">
                    <span className="contact-eyebrow">
                        GET IN TOUCH
                    </span>

                    <h1>
                        Let's <span>Connect.</span>
                    </h1>

                    <p>
                        Have a question, an opportunity, or just want to say hello?
                        I'd love to hear from you. Feel free to reach out!
                    </p>

                    <div className="contact-header-line"></div>
                </header>

                {/* Contact Content */}
                <section className="contact-content">

                    {/* Contact Information */}
                    <div className="contact-info-section">
                        <div className="contact-section-heading">
                            <span className="contact-small-label">
                                CONTACT DETAILS
                            </span>

                            <h2>Let's start a conversation</h2>

                            <p>
                                You can reach me through any of the following channels.
                                I'm always open to new connections and opportunities.
                            </p>
                        </div>

                        <div className="contact-info-grid">
                            {contactInfo.map((item, index) => (
                                <div className="contact-info-card" key={index}>
                                    <div className="contact-info-icon">
                                        {item.icon}
                                    </div>

                                    <div className="contact-info-text">
                                        <h3>{item.title}</h3>

                                        {item.link ? (
                                            <a
                                                href={item.link}
                                                target={item.link.startsWith('http') ? '_blank' : undefined}
                                                rel="noreferrer"
                                            >
                                                {item.value}
                                            </a>
                                        ) : (
                                            <span>{item.value}</span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="contact-social">
                            <h3>Follow Me</h3>

                            <div className="contact-social-links">
                                <a
                                    href="https://github.com/Israa-Abuelaish"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="GitHub"
                                >
                                    GitHub ↗
                                </a>

                                <a
                                    href="https://www.linkedin.com/in/israa-abuelaish-a923a8388"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="LinkedIn"
                                >
                                    LinkedIn ↗
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="contact-form-card">
                        <div className="contact-form-heading">
                            <span className="contact-small-label">
                                SEND A MESSAGE
                            </span>

                            <h2>Let's talk!</h2>

                            <p>
                                Fill out the form below and I'll get back to you.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="contact-form">

                            <div className="contact-form-row">
                                <div className="contact-field">
                                    <label htmlFor="contact-name">
                                        Your Name
                                    </label>

                                    <input
                                        type="text"
                                        id="contact-name"
                                        name="name"
                                        placeholder="Enter your name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="contact-field">
                                    <label htmlFor="contact-email">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        id="contact-email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="contact-field">
                                <label htmlFor="contact-subject">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    id="contact-subject"
                                    name="subject"
                                    placeholder="What is this about?"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="contact-field">
                                <label htmlFor="contact-message">
                                    Message
                                </label>

                                <textarea
                                    id="contact-message"
                                    name="message"
                                    placeholder="Write your message here..."
                                    rows="6"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                ></textarea>
                            </div>

                            <button type="submit" className="contact-submit-btn">
                                Send Message <span>↗</span>
                            </button>

                            <p className="contact-form-note">
                                Your message will be prepared in your default email app.
                            </p>

                        </form>
                    </div>

                </section>

                {/* Closing Section */}
                <section className="contact-cta">
                    <span>THANK YOU FOR VISITING</span>

                    <h2>Every great opportunity starts with a conversation.</h2>

                    <p>
                        Looking forward to hearing from you!
                    </p>
                </section>

            </div>
        </main>
    );
}
