import { useEffect, useRef } from 'react';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import './Experience.css';

function Experience() {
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

    const experiences = [
        {
            title: 'Electronics Intern',
            company: 'Mindnics Private Limited',
            location: 'Tiruchengode, India',
            period: 'Nov 2024 - Nov 2025',
            current: true,
            responsibilities: [
                'Developing IoT-based prototypes for automotive control systems using ESP32, optimizing firmware to enhance system responsiveness by 20%',
                'Conducting rigorous testing and validation of embedded systems, improving system reliability by 15%',
                'Designing RF communication modules achieving 95% signal accuracy in high-interference environments',
                'Collaborating with cross-functional teams to integrate automation solutions, reducing manual intervention by 15%',
                'Utilizing MATLAB and Python for data analysis and real-time monitoring of system performance metrics',
                'Implementing MQTT protocols for real-time data transmission in automation projects'
            ]
        }
    ];

    const education = [
        {
            degree: 'B.E. - Electronics & Communication Engineering',
            institution: 'K S Rangasamy College of Technology',
            period: '2020 - 2024',
            grade: 'CGPA: 7.82/10'
        },
        {
            degree: 'Higher Secondary Education',
            institution: 'The Sengunthar Higher Secondary School',
            period: 'Completed',
            grade: '12th: 64.4% | 10th: 81.4%'
        }
    ];

    return (
        <section className="experience" id="experience" ref={sectionRef}>
            <div className="container">
                <div className="section-header fade-in">
                    <h2 className="section-title">Experience & Education</h2>
                    <p className="section-subtitle">
                        My professional journey and academic background
                    </p>
                </div>

                <div className="experience-grid">
                    {/* Work Experience */}
                    <div className="experience-column fade-in">
                        <h3 className="column-title">
                            <FaBriefcase /> Work Experience
                        </h3>
                        <div className="timeline">
                            {experiences.map((exp, index) => (
                                <div className={`timeline-item ${exp.current ? 'current' : ''}`} key={index}>
                                    <div className="timeline-marker"></div>
                                    <div className="timeline-content">
                                        <div className="timeline-header">
                                            <h4 className="timeline-title">{exp.title}</h4>
                                            {exp.current && <span className="current-badge">Current</span>}
                                        </div>
                                        <p className="timeline-company">{exp.company}</p>
                                        <div className="timeline-meta">
                                            <span><FaMapMarkerAlt /> {exp.location}</span>
                                            <span><FaCalendarAlt /> {exp.period}</span>
                                        </div>
                                        <ul className="timeline-list">
                                            {exp.responsibilities.map((resp, i) => (
                                                <li key={i}>{resp}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Education */}
                    <div className="experience-column fade-in">
                        <h3 className="column-title">
                            <FaBriefcase /> Education
                        </h3>
                        <div className="timeline">
                            {education.map((edu, index) => (
                                <div className="timeline-item" key={index}>
                                    <div className="timeline-marker"></div>
                                    <div className="timeline-content">
                                        <h4 className="timeline-title">{edu.degree}</h4>
                                        <p className="timeline-company">{edu.institution}</p>
                                        <div className="timeline-meta">
                                            <span><FaCalendarAlt /> {edu.period}</span>
                                        </div>
                                        <p className="timeline-grade">{edu.grade}</p>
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

export default Experience;
