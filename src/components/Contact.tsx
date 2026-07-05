import { Mail, Phone, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        
        <div className="contact-header text-center fade-in-up">
          <h2 className="contact-title">
            Get in <span className="text-gradient">touch.</span>
          </h2>
          <p className="contact-subtitle">
            The fastest way is email. I reply within a working day.
          </p>
        </div>

        <div className="contact-layout fade-in-up" style={{ animationDelay: '0.2s' }}>
          
          {/* Left Column - Contact Info */}
          <div className="contact-info-list">
            <a href="mailto:Hungdaovluk28@gmail.com" className="contact-info-card">
              <div className="contact-icon-wrapper">
                <Mail size={20} className="icon-white" />
              </div>
              <div className="contact-info-text">
                <h4>EMAIL</h4>
                <p>Hungdaovluk28@gmail.com</p>
              </div>
            </a>
            
            <a href="tel:+84972501501" className="contact-info-card">
              <div className="contact-icon-wrapper">
                <Phone size={20} className="icon-white" />
              </div>
              <div className="contact-info-text">
                <h4>PHONE</h4>
                <p>+84 972 501 501</p>
              </div>
            </a>
            
            <a href="https://linkedin.com/in/henrydao1907" target="_blank" rel="noreferrer" className="contact-info-card">
              <div className="contact-icon-wrapper">
                <FaLinkedin size={20} className="icon-white" />
              </div>
              <div className="contact-info-text">
                <h4>LINKEDIN</h4>
                <p>in/henrydao1907</p>
              </div>
            </a>
            
            <a href="https://github.com/hungdao1907" target="_blank" rel="noreferrer" className="contact-info-card">
              <div className="contact-icon-wrapper">
                <FaGithub size={20} className="icon-white" />
              </div>
              <div className="contact-info-text">
                <h4>GITHUB</h4>
                <p>hungdao1907</p>
              </div>
            </a>
          </div>

          {/* Right Column - Form */}
          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">FIRST NAME</label>
                  <input type="text" id="firstName" placeholder="First Name *" />
                </div>
                <div className="form-group">
                  <label htmlFor="lastName">LAST NAME</label>
                  <input type="text" id="lastName" placeholder="Last Name *" />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="email">EMAIL ADDRESS</label>
                <input type="email" id="email" placeholder="Email *" />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">MESSAGE</label>
                <textarea id="message" rows={6} placeholder="Your message *"></textarea>
                <span className="char-count">0/1000</span>
              </div>
              
              <button type="button" className="btn btn-primary form-submit">
                <Send size={16} />
                Send Message
              </button>
            </form>
          </div>

        </div>

        {/* Map Section */}
        <div className="contact-map fade-in-up" style={{ animationDelay: '0.4s' }}>
          <iframe 
            src="https://maps.google.com/maps?q=Chung%20cư%20Saigonres%20Plaza,%20188%20Nguyễn%20Xí&t=&z=16&ie=UTF8&iwloc=&output=embed" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Location Map"
          ></iframe>
        </div>

      </div>
    </section>
  );
};

export default Contact;
