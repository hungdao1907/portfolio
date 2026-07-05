
import './Education.css';

const Education: React.FC = () => {
  return (
    <section id="education" className="section education">
      <div className="container">
        <h2 className="section-title fade-in-up text-center">
          <span className="text-gradient">Education</span>
        </h2>
        
        <div className="education-card glass-panel fade-in-up">
          <div className="education-header">
            <h3>Van Lang Saigon College (VLSC)</h3>
            <span className="education-year">Expected: 2026</span>
          </div>
          <div className="education-body">
            <p className="degree">Information Technology</p>
            <p className="description">
              Focused on modern web development, software engineering principles, and artificial intelligence integration. 
              Gained practical experience through hands-on projects and collaborative teamwork.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
