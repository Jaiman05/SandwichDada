import './Hero.css'
import logo from '../assets/Sandwich Dada Logo.png'

function Hero() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          {/* <div className="hero-badge">Opening Soon in Navrangpura</div> */}
          <h1 className="hero-title">
            Crafting <span className="text-orange">Delicious</span><br />
            Sandwiches with<br />
            <span className="text-green">Love</span>
          </h1>
          <p className="hero-description">
            Get ready for the ultimate sandwich experience! Fresh ingredients, secret sauces, 
            and grilled perfection in every bite.
          </p>
          <div className="hero-buttons">
            <button onClick={() => scrollToSection('menu')} className="btn-primary">View Menu</button>
            <button onClick={() => scrollToSection('contact')} className="btn-secondary">Get in Touch</button>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-logo-container">
            <img src={logo} alt="Sandwich Dada Logo" className="hero-logo-img" />
            <div className="hero-logo-text">SANDWICH DADA</div>
            <div className="hero-logo-subtitle">THE SANDWICH SPOT</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
