import { Download, MessageCircle } from 'lucide-react';
import './About.css';

const About = () => {
  const handleDownloadCV = (e: React.MouseEvent) => {
    e.preventDefault();
    const files = [
      { url: '/downloads/Cv.Daoanhhung.VI.pdf', name: 'Cv.Daoanhhung.VI.pdf' },
      { url: '/downloads/CV.DaoAnhHung.EN.pdf', name: 'CV.DaoAnhHung.EN.pdf' }
    ];

    files.forEach(file => {
      const link = document.createElement('a');
      link.href = file.url;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  };

  return (
    <section id="about" className="section about">
      <div className="container">
        
        <div className="about-header text-center fade-in-up">
          <p className="about-subtitle mono text-gradient">GET TO KNOW ME</p>
          <h2 className="about-title">
            About <span className="text-gradient">Me</span>
          </h2>
        </div>

        <div className="about-layout">
          {/* Left Column - Image Card */}
          <div className="about-image-card fade-in-up">
            <img src="/anhthecv.png" alt="Đào Anh Hùng" className="about-img" />
            <div className="image-overlay">
              <div className="image-info">
                <h3>Đào Anh Hùng</h3>
                <p>HO CHI MINH CITY, VN</p>
              </div>
              <div className="available-badge">
                <span className="badge-dot"></span>
                Available
              </div>
            </div>
          </div>

          {/* Right Column - Text & Stats */}
          <div className="about-content fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="about-text">
              <p>
                Hi, I'm Hùng — a <span className="text-highlight">Full-Stack Web Developer</span> based in Ho Chi Minh City, passionate about building complete web systems from Frontend to Backend.
              </p>
              <p>
                I've gained hands-on experience deploying real-world applications within the <span className="text-highlight">Node.js and ReactJS ecosystem</span>. I love working on complex integrations, such as connecting <span className="text-highlight">Artificial Intelligence (Gemini AI)</span> into user-facing products.
              </p>
              <p>
                Currently, I am a final-year Information Technology student seeking an internship opportunity to contribute practical value, grow professionally, and build robust digital experiences.
              </p>
            </div>

            <div className="about-grid">
              <div className="about-feature-card">
                <div className="feature-icon react-icon">⚛️</div>
                <h4>React & Node.js</h4>
                <p>Modern SPA and robust backend development for scalable platforms.</p>
              </div>
              
              <div className="about-feature-card">
                <div className="feature-icon ai-icon">🤖</div>
                <h4>AI Integrations</h4>
                <p>Integrating Google Gemini AI and chatbot webhooks (n8n).</p>
              </div>
              
              <div className="about-feature-card">
                <div className="feature-icon db-icon">🗄️</div>
                <h4>Database & ORM</h4>
                <p>PostgreSQL, MySQL, Prisma ORM structured for integrity.</p>
              </div>
              
              <div className="about-feature-card">
                <div className="feature-icon secure-icon">🔒</div>
                <h4>Secure & Compliant</h4>
                <p>Bcrypt hashing, JWT, and Role-Based Authorization flows.</p>
              </div>
            </div>

            <div className="about-actions">
              <a href="#" onClick={handleDownloadCV} className="btn btn-primary btn-outline">
                <Download size={18} />
                Download CV
              </a>
              <a href="#contact" className="btn btn-secondary">
                <MessageCircle size={18} />
                Get in Touch
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
