import { Link } from 'react-router-dom'
import { RESTAURANT_INFO } from '../data/menu'
import './page.css'

const TIMELINE = [
  { year: '2018', title: 'The Beginning', desc: 'Started as a small kitchen serving Hyderabadi biryani to neighbors.' },
  { year: '2020', title: 'First Restaurant', desc: 'Opened our flagship location in Downtown Food District.' },
  { year: '2022', title: 'Delivery Launch', desc: 'Expanded to online ordering with city-wide hot delivery.' },
  { year: '2024', title: '16 Varieties', desc: 'Added Lucknowi, Kolkata, and full vegetarian menu options.' },
]

const TEAM = [
  { name: 'Chef Rahim', role: 'Head Chef', bio: '25 years of Hyderabadi biryani expertise from Old City Hyderabad.' },
  { name: 'Chef Meera', role: 'Pastry & Sides', bio: 'Specializes in traditional desserts and raita pairings.' },
  { name: 'Arjun Patel', role: 'Operations', bio: 'Ensures every order leaves the kitchen perfect and on time.' },
]

export default function About() {
  return (
    <div className="page about">
      <div className="page-header">
        <h1>About Biryani House</h1>
        <p>A family passion project turned into the city's favorite biryani destination.</p>
      </div>

      <section className="about-story">
        <div className="about-text">
          <h2>Our Story</h2>
          <p>
            Biryani House was born from a simple belief: great biryani should taste like it was
            made in a grandmother's kitchen — patient, fragrant, and full of soul.
          </p>
          <p>
            Our founder, inspired by the bustling biryani stalls of Hyderabad and the refined
            dum techniques of Lucknow, spent years perfecting recipes before sharing them with
            the world. Today, we serve thousands of customers who trust us for authentic,
            slow-cooked biryani made with premium ingredients and zero shortcuts.
          </p>
          <p>
            Every batch is prepared in traditional handi pots, sealed with dough, and cooked on
            low flame — the true dum method that separates good biryani from unforgettable biryani.
          </p>
        </div>
        <div className="about-highlight">
          <div className="highlight-box">
            <span>🍲</span>
            <strong>100%</strong>
            <p>Fresh ingredients, no frozen meat</p>
          </div>
          <div className="highlight-box">
            <span>⏱️</span>
            <strong>2+ hrs</strong>
            <p>Slow dum cooking per batch</p>
          </div>
          <div className="highlight-box">
            <span>🧂</span>
            <strong>12</strong>
            <p>Secret spices in our masala</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Our Journey</h2>
        <div className="timeline">
          {TIMELINE.map((item) => (
            <div key={item.year} className="timeline-item">
              <span className="timeline-year">{item.year}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Meet the Team</h2>
        <div className="team-grid">
          {TEAM.map((member) => (
            <article key={member.name} className="team-card">
              <div className="team-avatar">{member.name.charAt(0)}</div>
              <h3>{member.name}</h3>
              <span className="team-role">{member.role}</span>
              <p>{member.bio}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="values-section">
        <h2>Our Values</h2>
        <ul className="values-list">
          <li>
            <strong>Authenticity</strong>
            <span>Traditional recipes, never compromised for speed.</span>
          </li>
          <li>
            <strong>Quality</strong>
            <span>Premium basmati, fresh produce, and halal-certified meat.</span>
          </li>
          <li>
            <strong>Community</strong>
            <span>Supporting local farmers and giving back through food drives.</span>
          </li>
          <li>
            <strong>Service</strong>
            <span>Hot, on-time delivery with a smile — every single order.</span>
          </li>
        </ul>
      </section>

      <div className="about-cta">
        <p>Experience the difference. Taste the tradition.</p>
        <Link to="/menu" className="btn btn-primary">Explore Our Menu</Link>
      </div>
    </div>
  )
}
