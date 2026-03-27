import { useState } from 'react'
import './Navbar.css'
import logo from '../assets/Sandwich Dada Logo.png'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <img src={logo} alt="Sandwich Dada" className="logo-icon" />
          <span className="logo-text">Sandwich Dada</span>
        </div>
        
        <div className={`navbar-menu ${isOpen ? 'active' : ''}`}>
          <button onClick={() => scrollToSection('home')} className="nav-link">Home</button>
          <button onClick={() => scrollToSection('specialties')} className="nav-link">Specialties</button>
          <button onClick={() => scrollToSection('menu')} className="nav-link">Menu</button>
          <button onClick={() => scrollToSection('reviews')} className="nav-link">Reviews</button>
          <button onClick={() => scrollToSection('contact')} className="nav-btn">Contact Us</button>
        </div>

        <button className="navbar-toggle" onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar
