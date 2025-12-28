import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaSun, FaMoon, FaDownload } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { theme, toggleTheme } = useTheme();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/#about' },
        { name: 'Skills', path: '/#skills' },
        { name: 'Projects', path: '/#projects' },
        { name: 'Experience', path: '/#experience' },
        { name: 'Blog', path: '/blog' },
        { name: 'Contact', path: '/#contact' }
    ];

    const handleNavClick = (path) => {
        setIsOpen(false);
        if (path.startsWith('/#')) {
            const element = document.getElementById(path.slice(2));
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-container">
                <Link to="/" className="nav-logo">
                    <span className="logo-text">Jeevanantham</span>
                    <span className="logo-dot">.</span>
                </Link>

                <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                            onClick={() => handleNavClick(link.path)}
                        >
                            {link.name}
                        </Link>
                    ))}

                    <a href="/resume.pdf" download className="btn btn-primary nav-btn">
                        <FaDownload /> Resume
                    </a>
                </div>

                <div className="nav-actions">
                    <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
                        {theme === 'dark' ? <FaSun /> : <FaMoon />}
                    </button>

                    <button
                        className="nav-toggle"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
