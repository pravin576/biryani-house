import { NavLink, Link } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import './nav.css'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const { itemCount } = useCart()

  function closeMenu() {
    setOpen(false)
  }

  return (
    <header className="nav">
      <Link to="/" className="brand" onClick={closeMenu}>
        <span className="brand-icon">🍛</span>
        Biryani House
      </Link>

      <button
        type="button"
        className="nav-toggle"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav className={`links ${open ? 'open' : ''}`}>
        <NavLink to="/" end onClick={closeMenu} className={({ isActive }) => (isActive ? 'active' : '')}>
          Home
        </NavLink>
        <NavLink to="/menu" onClick={closeMenu} className={({ isActive }) => (isActive ? 'active' : '')}>
          Menu
        </NavLink>
        <NavLink to="/about" onClick={closeMenu} className={({ isActive }) => (isActive ? 'active' : '')}>
          About
        </NavLink>
        <NavLink to="/order" onClick={closeMenu} className={({ isActive }) => (isActive ? 'active' : '')}>
          Order
          {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
        </NavLink>
        <NavLink to="/contact" onClick={closeMenu} className={({ isActive }) => (isActive ? 'active' : '')}>
          Contact
        </NavLink>
      </nav>
    </header>
  )
}
