import { useState, useEffect, useRef } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaPaperPlane } from 'react-icons/fa';
import './Contact.css';

function Contact() {
    const sectionRef = useRef(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState('');

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.1 }
        );

        const elements = sectionRef.current?.querySelectorAll('.fade-in');
        elements?.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Create mailto link
        const mailtoLink = `mailto:jeevanantham.m1218@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
        window.location.href = mailtoLink;
        setStatus('Opening email client...');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    const contactInfo = [
        { icon: <FaEnvelope />, label: 'Email', value: 'jeevanantham.m1218@gmail.com', link: 'mailto:jeevanantham.m1218@gmail.com' },
        { icon: <FaPhone />, label: 'Phone', value: '+91 9500845252', link: 'tel:+919500845252' },
        { icon: <FaMapMarkerAlt />, label: 'Location', value: 'Erode, Tamil Nadu, India', link: null }
    ];

    const socialLinks = [
        { icon: <FaLinkedin />, url: 'https://www.linkedin.com/in/jeevanantham-m-97002920b/', label: 'LinkedIn' },
        { icon: <FaGithub />, url: 'https://github.com/Jeeva-ECE', label: 'GitHub' }
    ];

    return (
        <section className="contact" id="contact" ref={sectionRef}>
            <div className="container">
                <div className="section-header fade-in">
                    <h2 className="section-title">Get In Touch</h2>
                    <p className="section-subtitle">
                        Have a project in mind or want to collaborate? Let's connect!
                    </p>
                </div>

                <div className="contact-grid">
                    {/* Contact Info */}
                    <div className="contact-info fade-in">
                        <h3 className="contact-heading">Let's Talk</h3>
                        <p className="contact-text">
                            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                        </p>

                        <div className="contact-details">
                            {contactInfo.map((item, index) => (
                                <div className="contact-item" key={index}>
                                    <div className="contact-icon">{item.icon}</div>
                                    <div className="contact-content">
                                        <span className="contact-label">{item.label}</span>
                                        {item.link ? (
                                            <a href={item.link} className="contact-value">{item.value}</a>
                                        ) : (
                                            <span className="contact-value">{item.value}</span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="contact-socials">
                            <span className="social-label">Follow me:</span>
                            <div className="social-links">
                                {socialLinks.map((social, index) => (
                                    <a href={social.url} target="_blank" rel="noopener noreferrer" key={index} aria-label={social.label}>
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="contact-form-wrapper fade-in">
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="name">Your Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email">Your Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label htmlFor="subject">Subject</label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    placeholder="Project Inquiry"
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows="5"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    placeholder="Tell me about your project..."
                                ></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary submit-btn">
                                <FaPaperPlane /> Send Message
                            </button>
                            {status && <p className="form-status">{status}</p>}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contact;
