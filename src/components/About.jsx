import { useEffect, useRef } from 'react';
import { FaMapMarkerAlt, FaGraduationCap, FaTrophy, FaLightbulb } from 'react-icons/fa';
import './About.css';

function About() {
    const sectionRef = useRef(null);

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

    const highlights = [
        { icon: <FaMapMarkerAlt />, label: 'Location', value: 'Erode, Tamil Nadu' },
        { icon: <FaGraduationCap />, label: 'Education', value: 'B.E. ECE (7.82 CGPA)' },
        { icon: <FaTrophy />, label: 'Awards', value: '4+ Hackathon Wins' },
        { icon: <FaLightbulb />, label: 'Projects', value: '10+ Completed' }
    ];

    return (
        <section className="about" id="about" ref={sectionRef}>
            <div className="container">
                <div className="section-header fade-in">
                    <h2 className="section-title">About Me</h2>
                    <p className="section-subtitle">
                        Passionate about creating innovative solutions through technology
                    </p>
                </div>

                <div className="about-content">
                    <div className="about-image-wrapper fade-in">
                        <div className="about-image-container">
                            <img
                                src="https://images.unsplash.com/photo-1549692520-acc6669e2f0c?w=500"
                                alt="Working on electronics"
                                className="about-image"
                            />
                            <div className="experience-badge">
                                <span className="exp-number">1+</span>
                                <span className="exp-text">Year Experience</span>
                            </div>
                        </div>
                    </div>

                    <div className="about-text fade-in">
                        <h3 className="about-heading">
                            Aspiring Engineer Specializing in <span className="text-gradient">IoT & Automation</span>
                        </h3>

                        <div className="highlight-box">
                            <p>
                                A passionate engineer dedicated to transforming automotive manufacturing through IoT,
                                automation, and embedded systems. I seek to contribute by developing and implementing
                                advanced solutions that boost operational efficiency and quality.
                            </p>
                        </div>

                        <p className="about-description">
                            My expertise spans RF communication, computer vision, and home automation, empowering me
                            to tackle complex engineering challenges and deliver sustained process improvements using
                            cutting-edge technology. Currently working as an Electronics Intern at Mindnics Private
                            Limited, developing IoT-based prototypes for automotive control systems.
                        </p>

                        <div className="about-highlights">
                            {highlights.map((item, index) => (
                                <div className="highlight-item" key={index}>
                                    <div className="highlight-icon">{item.icon}</div>
                                    <div className="highlight-content">
                                        <span className="highlight-label">{item.label}</span>
                                        <span className="highlight-value">{item.value}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
