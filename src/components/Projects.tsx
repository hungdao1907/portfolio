import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import './Projects.css';

const Projects: React.FC = () => {
  const projects = [
    {
      title: "Henry Fit - AI Integrated E-commerce Platform",
      year: "2026",
      live: "https://ai-fitness-store.onrender.com",
      github: "https://github.com/hungdao1907/ai-fitness-store",
      technologies: ["React 19", "Node.js", "Express", "TypeScript", "PostgreSQL", "Prisma", "Gemini AI", "TailwindCSS"],
      image: "/henryfit.png",
      description: [
        "Developed a Full-Stack E-commerce system including a multi-device shopping site and an Admin Dashboard with visual charts.",
        "Integrated Google Gemini AI to analyze user profiles and provide real-time personalized fitness outfit recommendations.",
        "Built a secure registration system with automated OTP verification and password encryption.",
        "Configured a cloud database (Prisma Postgres) and deployed the entire system to Render server."
      ],
      results: [
        "Successfully launched the project live with stable page loading performance and modern UI/UX design.",
        "The secure email OTP authentication flow and AI consulting feature operate smoothly at 100%."
      ]
    },
    {
      title: "News Management Website",
      year: "2026",
      live: null,
      github: "https://github.com/hungdao1907/management-website.git",
      technologies: ["Java Servlet", "JSP", "MySQL", "DAO Pattern"],
      image: null,
      description: [
        "Developed a news management website for publishing and managing articles with CRUD operations.",
        "Applied MVC architecture and DAO Pattern to separate processing logic and standardize the MySQL database.",
        "Built user interfaces that display well across devices and integrated role-based business logic."
      ],
      results: [
        "Completed a basic content management system, ensuring data integrity and accurate user authorization.",
        "Successfully understood and applied software design models to a practical project."
      ]
    }
  ];

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-title fade-in-up">
          <span className="text-gradient">Featured Projects</span>
        </h2>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className={`project-card glass-panel fade-in-up ${project.image ? 'has-image' : ''}`}
              style={{ animationDelay: `${0.2 * index}s` }}
            >
              
              {project.image && (
                <div className="project-image-wrapper">
                  <img src={project.image} alt={project.title} className="project-image" />
                </div>
              )}

              <div className="project-content">
                <div className="project-header">
                  <div>
                    <h3 className="project-title">{project.title}</h3>
                    <span className="project-year">{project.year}</span>
                  </div>
                  <div className="project-links">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub Repository">
                        <FaGithub size={20} />
                      </a>
                    )}
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer" aria-label="Live Demo">
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>
                
                <div className="project-tech">
                  {project.technologies.map((tech, tIndex) => (
                    <span key={tIndex} className="tech-badge">{tech}</span>
                  ))}
                </div>
                
                <div className="project-body">
                  <div className="project-section">
                    <h4>What I Built</h4>
                    <ul>
                      {project.description.map((desc, dIndex) => (
                        <li key={dIndex}>{desc}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="project-section">
                    <h4>Results Achieved</h4>
                    <ul>
                      {project.results.map((res, rIndex) => (
                        <li key={rIndex}>{res}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
