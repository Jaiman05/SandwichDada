import './Menu.css'

function Menu() {
  const menuItems = [
    {
      name: 'Spinach Corn Sandwich',
      description: 'Loaded with fresh veggies, cheese, and our signature green chutney',
      emoji: '🥗',
      isPopular: true
    },
    {
      name: 'Peri Peri Paneer Sandwich',
      description: 'Fiery peri peri sauce with mixed veggies and cheese',
      emoji: '🌶️',
      isPopular: true
    },
    {
      name: 'Masala Mayo Sandwich',
      description: 'A perfect blend of creamy mayo and Indian spices with crunchy veggies.',
      emoji: '🥪',
      isPopular: false
    },
    {
      name: 'Mexican Fiesta',
      description: 'A fiesta of bold Mexican spices, crunchy veggies, and creamy sauce in every bite',
      emoji: '🌮',
      isPopular: false
    },
    {
      name: 'Nachoos Sandwich',
      description: 'Spicy beans, salsa, cheese and nachos crunch',
      emoji: '🧀',
      isPopular: false
    },
    {
      name: 'Mumbaiyan Special Sandwich',
      description: 'Authentic Mumbai street-style sandwich loaded with fresh veggies and tangy chutneys',
      emoji: '🍅',
      isPopular: true
    }
  ]

  return (
    <section id="menu" className="menu">
      <div className="menu-container">
        <h2 className="section-title">
          Our <span className="text-green">Menu</span> Highlights
        </h2>
        <p className="section-subtitle">
          Hand-crafted sandwiches made fresh to order
        </p>
        
        <div className="menu-grid">
          {menuItems.map((item, index) => (
            <div key={index} className="menu-card">
              {item.isPopular && <span className="popular-badge">⭐ Popular</span>}
              <div className="menu-emoji">{item.emoji}</div>
              <h3 className="menu-item-name">{item.name}</h3>
              <p className="menu-item-description">{item.description}</p>
            </div>
          ))}
        </div>
        
        <p className="menu-footer">
          Full menu coming soon! Stay tuned for more delicious options.
        </p>
      </div>
    </section>
  )
}

export default Menu
