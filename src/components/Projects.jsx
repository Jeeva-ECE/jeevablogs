import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaExternalLinkAlt, FaArrowRight } from 'react-icons/fa';
import { projects } from '../data/projects';
import './Projects.css';

function Projects() {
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
        <section className="projects" id="projects" ref={sectionRef}>
            <div className="container">
                <div className="section-header fade-in">
                    <h2 className="section-title">Featured Projects</h2>
                    <p className="section-subtitle">
                        Innovative solutions I've built using IoT, AI, and embedded systems
                    </p>
                </div>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <article className={`project-card fade-in ${project.featured ? 'featured' : ''}`} key={project.id} style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="project-image">
                                <img src={project.image} alt={project.title} loading="lazy" />
                                <div className="project-overlay">
                                    <Link to={`/blog/${project.id}`} className="project-link">
                                        <FaExternalLinkAlt /> Read Case Study
                                    </Link>
                                </div>
                            </div>

                            <div className="project-content">
                                <span className="project-category">{project.category}</span>
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.shortDesc}</p>

                                <div className="project-tech">
                                    {project.technologies.slice(0, 4).map((tech, i) => (
                                        <span className="tech-tag" key={i}>{tech}</span>
                                    ))}
                                </div>

                                <div className="project-outcome">
                                    <span className="outcome-label">Outcome:</span>
                                    <span className="outcome-text">{project.outcome}</span>
                                </div>

                                <Link to={`/blog/${project.id}`} className="project-more">
                                    Read More <FaArrowRight />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="projects-cta fade-in">
                    <Link to="/blog" className="btn btn-secondary">
                        View All Projects <FaArrowRight />
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default Projects;
