import { useEffect, useRef } from 'react';
import { FaCode, FaMicrochip, FaCogs, FaBrain, FaWifi, FaBroadcastTower, FaEye, FaRobot, FaChartLine, FaNetworkWired, FaCodeBranch, FaCheckCircle } from 'react-icons/fa';
import { skills, competencies } from '../data/skills';
import './Skills.css';

const iconMap = {
    FaCode: FaCode,
    FaMicrochip: FaMicrochip,
    FaCogs: FaCogs,
    FaBrain: FaBrain,
    FaWifi: FaWifi,
    FaBroadcastTower: FaBroadcastTower,
    FaEye: FaEye,
    FaRobot: FaRobot,
    FaChartLine: FaChartLine,
    FaNetworkWired: FaNetworkWired,
    FaCodeBranch: FaCodeBranch,
    FaCheckCircle: FaCheckCircle
};

function Skills() {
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

    return (
        <section className="skills" id="skills" ref={sectionRef}>
            <div className="container">
                <div className="section-header fade-in">
                    <h2 className="section-title">Skills & Expertise</h2>
                    <p className="section-subtitle">
                        Technologies and tools I work with to bring ideas to life
                    </p>
                </div>

                <div className="skills-grid fade-in">
                    {Object.entries(skills).map(([key, category]) => {
                        const IconComponent = iconMap[category.icon];
                        return (
                            <div className="skill-category-card" key={key}>
                                <div className="skill-category-header">
                                    <div className="skill-icon">
                                        {IconComponent && <IconComponent />}
                                    </div>
                                    <h3>{category.title}</h3>
                                </div>
                                <div className="skill-tags">
                                    {category.items.map((skill, index) => (
                                        <span className="skill-tag" key={index}>{skill}</span>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="competencies-section fade-in">
                    <h3 className="competencies-title">Core Competencies</h3>
                    <div className="competencies-grid">
                        {competencies.map((comp, index) => {
                            const IconComponent = iconMap[comp.icon];
                            return (
                                <div className="competency-item" key={index}>
                                    {IconComponent && <IconComponent />}
                                    <span>{comp.name}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Skills;
