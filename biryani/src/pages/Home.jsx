import { Link } from 'react-router-dom'
import { BIRYANI_PHOTOS, heroImage } from '../data/images'
import BiryaniPhotoCard from '../components/BiryaniPhotoCard'
import './page.css'
import '../components/BiryaniPhotoCard.css'

export default function Home() {
  return (
    <div className="page home">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">Est. 2018 · Authentic Dum Biryani</span>
          <h1>Where Every Grain Tells a Story</h1>
          <p className="hero-sub">
            Slow-cooked in sealed pots, layered with saffron, and delivered fresh to your door.
          </p>
          <div className="hero-actions">
            <Link to="/menu" className="btn btn-primary">View Menu</Link>
            <Link to="/order" className="btn btn-outline">Order Now</Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-wrap">
            <img src={heroImage} alt="Hyderabadi chicken biryani" />
          </div>
        </div>
      </section>

      <section className="section biryani-gallery-section">
        <div className="section-header">
          <h2>Our Biryani</h2>
          <p>Pick your favorite — photo and one tap to order.</p>
        </div>
        <div className="photo-gallery">
          {BIRYANI_PHOTOS.map((item) => (
            <BiryaniPhotoCard key={item.id} {...item} showName />
          ))}
        </div>
      </section>

      <section className="cta-banner">
        <h2>Ready to Checkout?</h2>
        <p>Your cart is waiting — complete your order in minutes.</p>
        <Link to="/order" className="btn btn-primary btn-lg">Go to Order</Link>
      </section>
    </div>
  )
}
