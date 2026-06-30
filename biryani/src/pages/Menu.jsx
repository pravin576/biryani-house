import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MENU_ITEMS, CATEGORIES } from '../data/menu'
import { BIRYANI_PHOTOS, getDishImage } from '../data/images'
import { useCart } from '../context/CartContext'
import BiryaniPhotoCard from '../components/BiryaniPhotoCard'
import './page.css'
import '../components/BiryaniPhotoCard.css'

const PHOTO_IDS = new Set(BIRYANI_PHOTOS.map((p) => p.id))

export default function Menu() {
  const [filter, setFilter] = useState('all')
  const { addItem } = useCart()

  const filtered =
    filter === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((m) => m.category === filter)

  const photoItems = filtered.filter((d) => PHOTO_IDS.has(d.id))
  const otherItems = filtered.filter((d) => !PHOTO_IDS.has(d.id))

  return (
    <div className="page menu">
      <div className="page-header">
        <h1>Our Menu</h1>
        <p>Tap Order on any biryani photo to add it to your cart.</p>
      </div>

      <div className="category-tabs">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={filter === cat.id ? 'active' : ''}
            onClick={() => setFilter(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {photoItems.length > 0 && (
        <div className="photo-gallery menu-photo-section">
          {photoItems.map((dish) => {
            const photo = BIRYANI_PHOTOS.find((p) => p.id === dish.id)
            return (
              <BiryaniPhotoCard
                key={dish.id}
                id={dish.id}
                name={dish.name}
                price={dish.price}
                image={photo?.image ?? getDishImage(dish.id)}
                showName
              />
            )
          })}
        </div>
      )}

      {otherItems.length > 0 && (
        <>
          {photoItems.length > 0 && <h2 className="menu-other-heading">More Items</h2>}
          <ul className="menu-grid">
            {otherItems.map((dish) => (
              <li key={dish.id} className="menu-card">
                <div className="menu-card-top">
                  <div>
                    <h3>{dish.name}</h3>
                    <span className={`type-badge ${dish.type}`}>
                      {dish.type === 'veg' ? 'Veg' : 'Non-Veg'}
                    </span>
                  </div>
                  <span className="price">₹{dish.price.toFixed(2)}</span>
                </div>
                <p className="menu-desc">{dish.description}</p>
                <div className="menu-card-actions">
                  <button type="button" className="btn btn-sm btn-primary" onClick={() => addItem(dish.id)}>
                    Order · ₹{dish.price.toFixed(2)}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      {filtered.length === 0 && (
        <p className="empty-msg">No items in this category.</p>
      )}

      <div className="menu-cta">
        <Link to="/order" className="btn btn-primary btn-lg">Checkout</Link>
      </div>
    </div>
  )
}
