import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import './Header.css';

const Header = () => {
  const [activeTab, setActiveTab] = useState('Home');
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'About', 'Education', 'Projects', 'Skills', 'Contact'];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, link: string) => {
    e.preventDefault();
    setActiveTab(link);
    const targetId = link.toLowerCase();
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className="header">
      <div className={`nav-pill ${isScrolled ? 'scrolled' : ''}`}>
        
        {/* Logo */}
        <div className="nav-logo">
          <span className="mono">&lt;/&gt;</span>
        </div>

        {/* Navigation */}
        <nav className="nav-links">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className={`nav-link ${activeTab === link ? 'active' : ''}`}
              onClick={(e) => handleNavClick(e, link)}
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Theme Toggle */}
        <div className="nav-theme-toggle">
          <div className="toggle-switch" onClick={toggleTheme}>
            <div className={`toggle-thumb ${theme === 'light' ? 'light-mode' : ''}`}></div>
            {theme === 'dark' ? (
              <Moon size={14} className="theme-icon" />
            ) : (
              <Sun size={14} className="theme-icon" />
            )}
          </div>
        </div>

      </div>
    </header>
  );
};

export default Header;
