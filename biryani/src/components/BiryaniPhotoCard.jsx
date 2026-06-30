import { useCart } from '../context/CartContext'
import './BiryaniPhotoCard.css'

export default function BiryaniPhotoCard({ id, name, price, image, showName = false }) {
  const { addItem } = useCart()

  function handleOrder() {
    addItem(id)
  }

  return (
    <article className="biryani-photo-card">
      <div className="photo-wrap">
        <img src={image} alt={name} loading="lazy" />
        {showName && <span className="photo-label">{name}</span>}
      </div>
      <button type="button" className="btn btn-primary btn-order" onClick={handleOrder}>
        Order · ₹{price.toFixed(2)}
      </button>
    </article>
  )
}
