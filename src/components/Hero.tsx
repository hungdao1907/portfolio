import { User, Eye, ChevronDown } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero section">
      <div className="container hero-container">
        
        <div className="hero-content fade-in-up">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            Open for Internship · Ho Chi Minh City
          </div>
          
          <p className="hero-greeting mono">
            <span className="slash">//</span> hello, i'm
          </p>
          
          <div className="hero-title-container">
            <h1 className="hero-title text-gradient">Đào Anh Hùng</h1>
          </div>
          
          <div className="hero-roles">
            <h2 className="mono typewriter">
              Full-Stack Web Developer <span className="cursor">|</span>
            </h2>
          </div>
          
          <p className="hero-tagline">
            Final-year Information Technology student, passionate about building complete web systems from Frontend to Backend. Experienced in deploying real-world applications with the Node.js and ReactJS ecosystem. Currently seeking an internship opportunity to contribute practical value.
          </p>
          
          <div className="hero-ctas">
            <a href="#about" className="btn btn-primary">
              <User size={18} />
              About Me
            </a>
            <a href="#projects" className="btn btn-secondary">
              <Eye size={18} />
              View Work
            </a>
          </div>
        </div>

        <div className="hero-visual fade-in-up" style={{ animationDelay: '0.2s' }}>
          <img src="/hero-3d.png" alt="3D Code Bracket" className="hero-3d-img" />
        </div>

      </div>

      <div className="hero-scroll-cue">
        <span className="mono">SCROLL</span>
        <ChevronDown size={20} className="scroll-arrow" />
      </div>
    </section>
  );
};

export default Hero;
