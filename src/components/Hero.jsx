import { useEffect, useState } from 'react';
import { FaLinkedin, FaGithub, FaEnvelope, FaArrowDown } from 'react-icons/fa';
import heroImage from '../assets/images/Jeevanantham.jpg';
import './Hero.css';

function Hero() {
    const [text, setText] = useState('');
    const [index, setIndex] = useState(0);
    const roles = ['IoT Developer', 'Automation Specialist', 'Embedded Systems Engineer', 'AI Enthusiast'];

    useEffect(() => {
        const currentRole = roles[index];
        let charIndex = 0;
        let isDeleting = false;

        const type = () => {
            if (!isDeleting && charIndex <= currentRole.length) {
                setText(currentRole.slice(0, charIndex));
                charIndex++;
                setTimeout(type, 100);
            } else if (!isDeleting && charIndex > currentRole.length) {
                isDeleting = true;
                setTimeout(type, 2000);
            } else if (isDeleting && charIndex > 0) {
                setText(currentRole.slice(0, charIndex - 1));
                charIndex--;
                setTimeout(type, 50);
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                setIndex((prev) => (prev + 1) % roles.length);
            }
        };

        type();
    }, [index]);

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="hero" id="home">
            <div className="hero-bg">
                <div className="hero-gradient"></div>
                <div className="hero-particles"></div>
            </div>

            <div className="hero-content container">
                <div className="hero-text">
                    <p className="hero-greeting">Hello, I'm</p>
                    <h1 className="hero-name">
                        Jeevanantham <span className="text-gradient">M</span>
                    </h1>
                    <h2 className="hero-role">
                        <span className="role-prefix">I'm a </span>
                        <span className="role-text">{text}</span>
                        <span className="cursor">|</span>
                    </h2>
                    <p className="hero-description">
                        Passionate about transforming ideas into reality through IoT, automation,
                        and embedded systems. Specializing in creating innovative solutions that
                        boost operational efficiency and quality.
                    </p>

                    <div className="hero-cta">
                        <button className="btn btn-primary" onClick={() => scrollToSection('projects')}>
                            View My Work
                        </button>
                        <a href="/resume.pdf" download className="btn btn-secondary">
                            Download Resume
                        </a>
                    </div>

                    <div className="hero-socials">
                        <a href="https://www.linkedin.com/in/jeevanantham-m-97002920b/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                            <FaLinkedin />
                        </a>
                        <a href="https://github.com/Jeeva-ECE" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                            <FaGithub />
                        </a>
                        <a href="mailto:jeevanantham.m1218@gmail.com" aria-label="Email">
                            <FaEnvelope />
                        </a>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="hero-image-container">
                        <div className="hero-image-border"></div>
                        <img
                            src={heroImage}
                            alt="Jeevanantham M"
                            className="hero-image"
                        />
                        <div className="hero-image-dots"></div>
                    </div>
                </div>
            </div>

            <button className="scroll-indicator" onClick={() => scrollToSection('about')} aria-label="Scroll down">
                <FaArrowDown />
            </button>
        </section>
    );
}

export default Hero;
