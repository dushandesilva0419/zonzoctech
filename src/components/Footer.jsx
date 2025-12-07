import React from 'react';
import '../styles/footer.css';

const Footer = () => {
  const servicesLinks = [
    'Digital Marketing Services',
    'SEO Services',
    'PPC Services',
    'Content Marketing Services',
    'Social Media Services',
    'Web Design Services',
    'Digital Advertising Services'
  ];

  const knowledgebaseLinks = [
    'Digital Marketing',
    'SEO',
    'PPC',
    'Content Marketing',
    'Social Media',
    'Web Design',
    'Amazon'
  ];

  const companyLinks = [
    'About Us',
    'Careers',
    'Community Impact',
    'Contact Us',
    'Industries We Serve',
    'Locations',
    'Phishing Scam Alert'
  ];

  const exploreLinks = [
    'Digital Marketing Trends',
    'Generative Engine Optimization',
    'HTTP Status Codes',
    'SEO in Digital Marketing',
    'SEO vs. SEM',
    'Return on Ad Spend',
    'Revenue Marketing Playbook'
  ];

  return (
    <footer className="footer">
      {/* Stats & CTA Section */}
      <div className="footer-top">
        <div className="footer-top-container">
          <div className="stats-section">
            <div className="stat-item">
              <h3 className="stat-number">150+</h3>
              <p className="stat-label">COMPLETED PROJECTS</p>
            </div>
            <div className="stat-item">
              <h3 className="stat-number">12</h3>
              <p className="stat-label">YEARS OF EXPERIENCE</p>
            </div>
          </div>

          <div className="cta-box">
            <h3 className="cta-title">Discover how we can help your business grow</h3>
            <div className="cta-form">
              <input 
                type="url" 
                placeholder="Enter your website" 
                className="cta-input"
              />
              <button className="cta-button">Send me a Proposal!</button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="footer-main">
        <p> <span className='line'>_______</span> _________________________________________________________________________________________________________________________________________________________________________</p>
        <div className="footer-container">
          {/* Left Column - Branding */}
          <div className="footer-brand">
            <div className="footer-logo">
              <img src="/site_logo_2.svg" alt="techco" className="logo-text-img" />
            </div>
            <p className="footer-tagline">
              Celebrating 25+ Years of Digital Marketing Excellence
            </p>
            <div className="footer-contact-box">
              <h4 className="contact-heading">
                Ready to speak with a marketing expert? Give us a ring
              </h4>
              <a href="tel:+941234567890" className="phone-button">
                +94 123 4567 8978
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div className="footer-column">
            <h4 className="footer-column-title">Services</h4>
            <ul className="footer-links">
              {servicesLinks.map((link, index) => (
                <li key={index}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Knowledgebase Column */}
          <div className="footer-column">
            <h4 className="footer-column-title">Knowledgebase</h4>
            <ul className="footer-links">
              {knowledgebaseLinks.map((link, index) => (
                <li key={index}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="footer-column">
            <h4 className="footer-column-title">Company</h4>
            <ul className="footer-links">
              {companyLinks.map((link, index) => (
                <li key={index}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Column */}
          <div className="footer-column">
            <h4 className="footer-column-title">Explore</h4>
            <ul className="footer-links">
              {exploreLinks.map((link, index) => (
                <li key={index}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <p className='last-line'><span className='line'>________</span>_______________________________________________________________________________________________________________________________________________________________________________</p>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p className="copyright">Zonzoctech© 2010-2025</p>
          <div className="social-icons">
            <a href="#" className="social-icon">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="#" className="social-icon">
              <i className="fa-brands fa-twitter"></i>
            </a>
            <a href="#" className="social-icon">
              <i className="fa-brands fa-youtube"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;