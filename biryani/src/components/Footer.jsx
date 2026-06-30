import { Link } from 'react-router-dom'
import { RESTAURANT_INFO } from '../data/menu'
import './footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <h3>{RESTAURANT_INFO.name}</h3>
          <p>{RESTAURANT_INFO.tagline}</p>
          <p className="footer-address">{RESTAURANT_INFO.address}</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <Link to="/menu">Menu</Link>
          <Link to="/order">Order Online</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-hours">
          <h4>Opening Hours</h4>
          {RESTAURANT_INFO.hours.map((h) => (
            <p key={h.days}>
              <span>{h.days}</span>
              <span>{h.time}</span>
            </p>
          ))}
        </div>

        <div className="footer-contact">
          <h4>Get in Touch</h4>
          <a href={`tel:${RESTAURANT_INFO.phone.replace(/\s/g, '')}`}>{RESTAURANT_INFO.phone}</a>
          <a href={`mailto:${RESTAURANT_INFO.email}`}>{RESTAURANT_INFO.email}</a>
          <p className="footer-note">Free delivery on orders over $35</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Biryani House. All rights reserved.</p>
        <p>Made with spice & love 🌶️</p>
      </div>
    </footer>
  )
}
