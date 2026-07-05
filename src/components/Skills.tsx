import { 
  FaReact, FaHtml5, FaCss3Alt, FaChartBar, 
  FaNodeJs, FaDatabase, FaGitAlt, FaGithub, FaServer, FaRobot, FaCogs
} from 'react-icons/fa';
import { 
  SiVite, SiTailwindcss, SiExpress, SiSpringboot, SiDotnet, 
  SiPrisma, SiPostgresql, SiMysql 
} from 'react-icons/si';
import { BiCodeAlt } from 'react-icons/bi';
import './Skills.css';

const Skills = () => {
  const skillGroups = [
    {
      title: "Frontend & Languages",
      icon: <BiCodeAlt />,
      skills: [
        { name: 'JavaScript', icon: <FaReact color="#F7DF1E" /> }, // Actually JS but just using icon
        { name: 'TypeScript', icon: <FaReact color="#3178C6" /> },
        { name: 'React', icon: <FaReact color="#61DAFB" /> },
        { name: 'Vite', icon: <SiVite color="#646CFF" /> },
        { name: 'Tailwind', icon: <SiTailwindcss color="#06B6D4" /> },
        { name: 'HTML5', icon: <FaHtml5 color="#E34F26" /> },
        { name: 'CSS3', icon: <FaCss3Alt color="#1572B6" /> },
        { name: 'Recharts', icon: <FaChartBar color="#22d3ee" /> },
      ]
    },
    {
      title: "Backend & Database",
      icon: <FaDatabase />,
      skills: [
        { name: 'Node.js', icon: <FaNodeJs color="#339933" /> },
        { name: 'Express', icon: <SiExpress color="#888" /> },
        { name: 'Spring Boot', icon: <SiSpringboot color="#6DB33F" /> },
        { name: '.NET', icon: <SiDotnet color="#512BD4" /> },
        { name: 'Prisma', icon: <SiPrisma color="#888" /> },
        { name: 'PostgreSQL', icon: <SiPostgresql color="#4169E1" /> },
        { name: 'MySQL', icon: <SiMysql color="#4479A1" /> },
        { name: 'SQL Server', icon: <FaDatabase color="#CC2927" /> },
      ]
    },
    {
      title: "Tooling & Integrations",
      icon: <FaCogs />,
      skills: [
        { name: 'Git', icon: <FaGitAlt color="#F05032" /> },
        { name: 'GitHub', icon: <FaGithub color="#888" /> },
        { name: 'Render', icon: <FaServer color="#46E3B7" /> },
        { name: 'Gemini AI', icon: <FaRobot color="#4285F4" /> },
        { name: 'n8n', icon: <FaCogs color="#FF6D5A" /> },
      ]
    }
  ];

  return (
    <section id="skills" className="section skills">
      <div className="container">
        
        <div className="skills-header text-center fade-in-up">
          <p className="about-subtitle mono text-gradient">MY TOOLKIT</p>
          <h2 className="about-title">
            Skills & <span className="text-gradient">Stack</span>
          </h2>
          <p className="skills-subtitle">
            Information Technology student, picked up the ecosystem along the way.
          </p>
        </div>

        <div className="skills-container">
          {skillGroups.map((group, gIndex) => (
            <div key={gIndex} className="skill-group-card fade-in-up" style={{ animationDelay: `${gIndex * 0.2}s` }}>
              <div className="skill-group-header">
                <span className="group-icon">{group.icon}</span>
                <h3>{group.title}</h3>
              </div>
              
              <div className="skill-tiles">
                {group.skills.map((skill, sIndex) => (
                  <div key={sIndex} className="skill-tile" title={skill.name}>
                    {skill.icon}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
