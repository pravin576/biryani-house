import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { RESTAURANT_INFO } from '../data/menu'
import './page.css'

export default function Order() {
  const { items, updateQty, removeItem, clearCart, subtotal, itemCount } = useCart()
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    type: 'delivery',
    notes: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const deliveryFee = form.type === 'delivery' ? RESTAURANT_INFO.deliveryFee : 0
  const total = subtotal + deliveryFee
  const meetsMin = subtotal >= RESTAURANT_INFO.minOrder

  function handleChange(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (items.length === 0) return
    if (!meetsMin) return

    console.log('Order placed', { form, items, total })
    setSubmitted(true)
    clearCart()
    setForm({ name: '', phone: '', email: '', address: '', type: 'delivery', notes: '' })
  }

  if (submitted) {
    return (
      <div className="page order">
        <div className="order-success">
          <span className="success-icon">✓</span>
          <h1>Order Placed!</h1>
          <p>Thank you for ordering from Biryani House. We'll call you shortly to confirm.</p>
          <p className="muted">Estimated time: 35–45 minutes</p>
          <div className="hero-actions">
            <Link to="/menu" className="btn btn-outline" onClick={() => setSubmitted(false)}>Order More</Link>
            <Link to="/" className="btn btn-primary" onClick={() => setSubmitted(false)}>Back to Home</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page order">
      <div className="page-header">
        <h1>Place Your Order</h1>
        <p>Add items from the menu, fill in your details, and we'll get cooking.</p>
      </div>

      <div className="order-layout">
        <section className="order-cart">
          <h2>Your Cart {itemCount > 0 && `(${itemCount} items)`}</h2>

          {items.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty.</p>
              <Link to="/menu" className="btn btn-primary">Browse Menu</Link>
            </div>
          ) : (
            <>
              <ul className="cart-list">
                {items.map((item) => (
                  <li key={item.id} className="cart-item">
                    <div className="cart-item-info">
                      <strong>{item.name}</strong>
                      <span className="muted">₹{item.price.toFixed(2)} each</span>
                    </div>
                    <div className="cart-item-controls">
                      <button type="button" onClick={() => updateQty(item.id, item.qty - 1)} aria-label="Decrease">−</button>
                      <span>{item.qty}</span>
                      <button type="button" onClick={() => updateQty(item.id, item.qty + 1)} aria-label="Increase">+</button>
                      <span className="cart-item-total">₹{(item.price * item.qty).toFixed(2)}</span>
                      <button type="button" className="remove-btn" onClick={() => removeItem(item.id)} aria-label="Remove">×</button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="cart-summary">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                {form.type === 'delivery' && (
                  <div className="summary-row">
                    <span>Delivery Fee</span>
                    <span>₹{deliveryFee.toFixed(2)}</span>
                  </div>
                )}
                <div className="summary-row total">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                {!meetsMin && (
                  <p className="min-order-warning">
                    Minimum order is ₹{RESTAURANT_INFO.minOrder.toFixed(2)}. Add ₹{(RESTAURANT_INFO.minOrder - subtotal).toFixed(2)} more.
                  </p>
                )}
              </div>
            </>
          )}
        </section>

        <section className="order-form-section">
          <h2>Delivery Details</h2>
          <form className="form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>
                Full Name *
                <input name="name" value={form.name} onChange={handleChange} required placeholder="Your name" />
              </label>
              <label>
                Phone *
                <input name="phone" type="tel" value={form.phone} onChange={handleChange} required placeholder="+1 (555) 000-0000" />
              </label>
            </div>

            <label>
              Email
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@email.com" />
            </label>

            <fieldset className="order-type">
              <legend>Order Type</legend>
              <label className="radio-label">
                <input type="radio" name="type" value="delivery" checked={form.type === 'delivery'} onChange={handleChange} />
                Delivery (+₹{RESTAURANT_INFO.deliveryFee.toFixed(2)})
              </label>
              <label className="radio-label">
                <input type="radio" name="type" value="pickup" checked={form.type === 'pickup'} onChange={handleChange} />
                Pickup (Free)
              </label>
            </fieldset>

            {form.type === 'delivery' && (
              <label>
                Delivery Address *
                <textarea name="address" value={form.address} onChange={handleChange} rows={3} required placeholder="Street, apartment, city, zip" />
              </label>
            )}

            <label>
              Special Instructions
              <textarea name="notes" value={form.notes} onChange={handleChange} rows={2} placeholder="Extra raita, less spicy, etc." />
            </label>

            <button
              type="submit"
              className="btn btn-primary btn-lg btn-block"
              disabled={items.length === 0 || !meetsMin}
            >
              Place Order · ₹{total.toFixed(2)}
            </button>
          </form>
        </section>
      </div>
    </div>
  )
}
