import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  ExternalLink,
  Globe2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X
} from 'lucide-react';
import ScrollMotion from './ScrollMotion';
import IntroAnimation from './IntroAnimation';
import './Layout.css';
import '../App.css';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/blogs', label: 'Blogs' },
];

export default function Layout() {
  const location = useLocation();
  const year = new Date().getFullYear();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const whatsappMessage = 'Hi Cad Labs, I’d like to discuss a Salesforce/Odoo project for my business.';
  const encodedWhatsappMessage = encodeURIComponent(whatsappMessage);
  const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Mondeal+Heights+B+Wing+6th+Floor+Sarkhej+Gandhinagar+Hwy+Ahmedabad+Gujarat+380015';

  const toggleMenu = () => setIsMobileMenuOpen((open) => !open);
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="app-container">
      <IntroAnimation />
      <ScrollMotion />

      {/* Navigation — always the dark glass bar, matching apple.com's nav across every section */}
      <nav className="navbar">
        <div className="nav-content container">
          <Link to="/" onClick={closeMenu} className="logo-link" aria-label="Cad Labs home">
            <img className="logo-image-full" src="/brand-logo-white.svg" alt="Cad Labs Technology LLP" />
            <img className="logo-image-symbol" src="/brand-icon.svg" alt="Cad Labs" />
          </Link>

          <div className="nav-links desktop-only">
            {NAV_LINKS.map(({ to, label }) => (
              <Link key={to} to={to} className={location.pathname === to ? 'nav-link-active' : ''}>
                {label}
              </Link>
            ))}
            <a href="#contact" className="btn btn-primary nav-cta">Contact Us</a>
          </div>

          <button
            className="mobile-menu-toggle"
            onClick={toggleMenu}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            type="button"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="mobile-nav-dropdown">
            {NAV_LINKS.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={location.pathname === to ? 'nav-link-active' : ''}
                onClick={closeMenu}
              >
                {label}
              </Link>
            ))}
            <a href="#contact" className="btn btn-primary text-center" onClick={closeMenu}>Contact Us</a>
          </div>
        )}
      </nav>

      <main className="site-main">
        <Outlet />
      </main>

      {/* Footer — light surface, matching apple.com's light footer beneath dark/light content sections */}
      <footer id="contact" className="footer">
        <div className="container">
          <div className="footer-grid">
            <section className="footer-brand" aria-label="CAD Labs company information">
              <img
                className="footer-logo"
                src="/brand-logo-black.svg"
                alt="CAD Labs Technology LLP"
              />
              <p className="footer-tagline">Elevating businesses through technology.</p>

              <div className="footer-global-presence">
                <div className="footer-global-presence-label">
                  <span>Global</span>
                  <span>Presence</span>
                </div>
                <div className="footer-global-divider" />
                <div className="footer-global-item">
                  <span aria-hidden="true">🇮🇳</span>
                  <span>India</span>
                </div>
                <div className="footer-global-divider" />
                <div className="footer-global-item">
                  <div className="footer-global-flags">
                    <span aria-hidden="true">🇺🇸</span>
                    <span aria-hidden="true">🇨🇦</span>
                  </div>
                  <div className="footer-global-item-label">
                    <span>US &</span>
                    <span>Canada</span>
                  </div>
                </div>
              </div>

              <a className="footer-info-row" href="mailto:akshay@thecadlabs.com">
                <Mail size={16} aria-hidden="true" />
                <span>akshay@thecadlabs.com</span>
              </a>
              <div className="footer-info-row footer-address">
                <MapPin size={16} aria-hidden="true" />
                <span>Mondeal Heights, B Wing, 6th Floor, Sarkhej - Gandhinagar Hwy, near Novotel Hotel, Ahmedabad, Gujarat 380015</span>
              </div>
              <a className="footer-map-link" href={mapsUrl} target="_blank" rel="noreferrer">
                View on Google Maps
                <ExternalLink size={13} aria-hidden="true" />
              </a>
              <div className="footer-socials" aria-label="Social links">
                <a href="#" aria-label="LinkedIn"><span aria-hidden="true">in</span></a>
                <a href="#" aria-label="Twitter/X"><span aria-hidden="true">X</span></a>
                <a href="#" aria-label="YouTube"><span aria-hidden="true">YT</span></a>
              </div>
            </section>

            <nav className="footer-column footer-company-nav" aria-label="Company navigation">
              <span className="footer-section-label">Company</span>
              <Link to="/">About us</Link>
              <Link to="/services">Services</Link>
              <Link to="/projects">Portfolio</Link>
              <a href="#contact">Careers</a>
              <Link to="/blogs">Blog</Link>
            </nav>

            <section className="footer-column footer-contact-column" aria-label="Contact options">
              <span className="footer-section-label">Contact us</span>

              <div className="footer-contact-card">
                <div className="footer-contact-card-title">
                  <Globe2 size={16} aria-hidden="true" />
                  <span>India customers</span>
                </div>
                <a className="footer-contact-phone" href="tel:+917383497585">+91 73834 97585</a>
                <div className="footer-contact-actions">
                  <a
                    className="footer-contact-button footer-contact-button-whatsapp"
                    href={`https://wa.me/917383497585?text=${encodedWhatsappMessage}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    WhatsApp
                  </a>
                  <a className="footer-contact-button footer-contact-button-call" href="tel:+917383497585">
                    <Phone size={15} aria-hidden="true" />
                    Call
                  </a>
                </div>
                <p className="footer-alt-number">Alt: <a href="tel:+918866617388">+91 88666 17388</a></p>
              </div>

              <div className="footer-contact-card">
                <div className="footer-contact-card-title">
                  <Globe2 size={16} aria-hidden="true" />
                  <span>US / Canada customers</span>
                </div>
                <a className="footer-contact-phone" href="tel:+13828820867">+1 (382) 882-0867</a>
                <div className="footer-contact-actions">
                  <a
                    className="footer-contact-button footer-contact-button-whatsapp"
                    href={`https://wa.me/13828820867?text=${encodedWhatsappMessage}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    WhatsApp
                  </a>
                  <a className="footer-contact-button footer-contact-button-call" href="tel:+13828820867">
                    <Phone size={15} aria-hidden="true" />
                    Call
                  </a>
                </div>
              </div>
            </section>
          </div>

          <div className="footer-bottom">
            <p>&copy; {year} CAD Labs Technology LLP. All rights reserved.</p>
            <div className="footer-legal-links">
              <a href="#">Privacy policy</a>
              <a href="#">Terms of service</a>
              <a href="#">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
