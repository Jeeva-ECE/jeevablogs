import { Link } from 'react-router-dom';
import { FaLinkedin, FaGithub, FaEnvelope, FaHeart, FaArrowUp } from 'react-icons/fa';
import './Footer.css';

function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <Link to="/" className="footer-logo">
                            <span>Jeevanantham</span>
                            <span className="logo-dot">.</span>
                        </Link>
                        <p className="footer-tagline">
                            IoT & Automation Specialist passionate about creating innovative solutions.
                        </p>
                    </div>

                    <div className="footer-links">
                        <h4>Quick Links</h4>
                        <nav>
                            <Link to="/">Home</Link>
                            <Link to="/#about">About</Link>
                            <Link to="/#projects">Projects</Link>
                            <Link to="/blog">Blog</Link>
                            <Link to="/#contact">Contact</Link>
                        </nav>
                    </div>

                    <div className="footer-contact">
                        <h4>Get In Touch</h4>
                        <a href="mailto:jeevanantham.m1218@gmail.com">jeevanantham.m1218@gmail.com</a>
                        <p>Erode, Tamil Nadu, India</p>
                        <div className="footer-socials">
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
                </div>

                <div className="footer-bottom">
                    <p>
                        © {currentYear} Jeevanantham M. Made with <FaHeart className="heart" /> in India
                    </p>
                    <button className="scroll-top" onClick={scrollToTop} aria-label="Scroll to top">
                        <FaArrowUp />
                    </button>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
