import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';

function App() {
  // Generate random particles
  const particles = Array.from({ length: 30 }).map((_, i) => {
    const size = Math.random() * 4 + 1;
    return (
      <div
        key={i}
        className="particle"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          left: `${Math.random() * 100}vw`,
          animationDuration: `${Math.random() * 10 + 10}s`,
          animationDelay: `${Math.random() * -20}s`,
        }}
      />
    );
  });

  return (
    <div className="app-container">
      <div className="particles">
        {particles}
      </div>

      <Header />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      <footer style={{ textAlign: 'center', padding: '3rem 0', opacity: 0.5, borderTop: '1px solid rgba(255,255,255,0.05)', fontSize: '0.85rem' }}>
        <p>© {new Date().getFullYear()} Đào Anh Hùng. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
