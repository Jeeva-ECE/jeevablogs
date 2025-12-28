import { useEffect, useRef } from 'react';
import { FaCertificate, FaTrophy, FaMedal } from 'react-icons/fa';
import './Certifications.css';

function Certifications() {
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

    const certifications = [
        { name: 'Python Crash Course', org: 'Udemy', year: '2023', icon: <FaCertificate /> },
        { name: 'Digital 101 Course', org: 'NASSCOM', year: '2022', icon: <FaCertificate /> },
        { name: 'IoT, AI & ML Systems Design', org: 'AICTE & STMicroelectronics', year: '2023', icon: <FaCertificate /> },
        { name: 'Machine Learning in MATLAB', org: 'Udemy', year: '2023', icon: <FaCertificate /> }
    ];

    const awards = [
        {
            name: 'ARM Inventors Challenge 2023',
            description: 'Winner with ₹50,000 cash prize for "Crop Smart Analyzer"',
            icon: <FaTrophy />
        },
        {
            name: 'Smart India Hackathon 2022',
            description: 'Internal Hackathon Winner - "OCR Fastest Scanning Device"',
            icon: <FaMedal />
        },
        {
            name: 'IIC Regional Meet 2022',
            description: 'Best Innovation Stall Award at PSNA College',
            icon: <FaMedal />
        },
        {
            name: 'MSME Idea Hackathon 2022',
            description: 'Proposal for "BookMate Device"',
            icon: <FaMedal />
        }
    ];

    return (
        <section className="certifications" id="certifications" ref={sectionRef}>
            <div className="container">
                <div className="certs-awards-grid">
                    {/* Certifications */}
                    <div className="cert-column fade-in">
                        <h3 className="column-title">
                            <FaCertificate /> Certifications
                        </h3>
                        <div className="cert-list">
                            {certifications.map((cert, index) => (
                                <div className="cert-item" key={index}>
                                    <div className="cert-icon">{cert.icon}</div>
                                    <div className="cert-content">
                                        <h4 className="cert-name">{cert.name}</h4>
                                        <p className="cert-org">{cert.org}</p>
                                    </div>
                                    <span className="cert-year">{cert.year}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Awards */}
                    <div className="award-column fade-in">
                        <h3 className="column-title">
                            <FaTrophy /> Awards & Achievements
                        </h3>
                        <div className="award-list">
                            {awards.map((award, index) => (
                                <div className="award-item" key={index}>
                                    <div className="award-icon">{award.icon}</div>
                                    <div className="award-content">
                                        <h4 className="award-name">{award.name}</h4>
                                        <p className="award-desc">{award.description}</p>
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

export default Certifications;
