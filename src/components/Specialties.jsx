import './Specialties.css'

function Specialties() {
  const specialties = [
    {
      icon: '🔥',
      title: 'Grilled Perfection',
      description: 'Every sandwich is grilled to golden perfection with our special technique that locks in flavor and creates that perfect crunch.'
    },
    {
      icon: '🥬',
      title: 'Fresh Ingredients',
      description: 'We use only the freshest vegetables, premium meats, and artisan breads sourced daily from local suppliers.'
    },
    {
      icon: '✨',
      title: 'Secret Sauces',
      description: "Our chef's special signature sauces are made in-house with a secret blend of herbs and spices that elevate every bite."
    },
    {
      icon: '⏱️',
      title: 'Quick Service',
      description: 'Fast, friendly service without compromising on quality. Perfect for busy professionals and families on the go.'
    },
    {
      icon: '💯',
      title: 'Quality Guaranteed',
      description: 'We stand behind every sandwich we make. Not satisfied? We will make it right, no questions asked.'
    },
    {
      icon: '💰',
      title: 'Value for Money',
      description: 'Premium quality sandwiches at affordable prices. Great taste should not break the bank!'
    }
  ]

  return (
    <section id="specialties" className="specialties">
      <div className="specialties-container">
        <h2 className="section-title">
          What Makes Us <span className="text-orange">Special</span>
        </h2>
        <p className="section-subtitle">
          We're not just making sandwiches, we're creating memorable food experiences
        </p>
        
        <div className="specialties-grid">
          {specialties.map((item, index) => (
            <div key={index} className="specialty-card">
              <div className="specialty-icon">{item.icon}</div>
              <h3 className="specialty-title">{item.title}</h3>
              <p className="specialty-description">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Specialties
