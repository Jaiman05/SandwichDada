import './Reviews.css'

function Reviews() {
  const reviews = [
    {
      name: 'Priya Shah',
      time: '2 weeks ago',
      rating: 5,
      text: 'Best sandwiches in Navrangpura! The paneer tikka special is absolutely delicious. Fresh ingredients and quick service every time!'
    },
    {
      name: 'Rahul Mehta',
      time: '1 month ago',
      rating: 5,
      text: "I'm a regular customer now! The secret sauces are truly unique. Love the Mexican Fiesta sandwich. Highly recommend!"
    },
    {
      name: 'Anjali Desai',
      time: '3 weeks ago',
      rating: 5,
      text: 'Perfect spot for a quick lunch. Great taste, hygienic preparation, and friendly staff. The cheese corn overload is my favorite!'
    },
    {
      name: 'Karan Patel',
      time: '1 week ago',
      rating: 4,
      text: 'Excellent value for money. Good portion sizes and the sandwiches are always served hot and fresh. Will definitely visit again!'
    }
  ]

  return (
    <section id="reviews" className="reviews">
      <div className="reviews-container">
        <h2 className="section-title">
          What Our <span className="text-orange">Customers</span> Say
        </h2>
        <p className="section-subtitle">
          Real reviews from real sandwich lovers
        </p>
        
        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <div key={index} className="review-card">
              <div className="review-header">
                <div className="review-avatar">{review.name.charAt(0)}</div>
                <div className="review-info">
                  <h4 className="review-name">{review.name}</h4>
                  <p className="review-time">{review.time}</p>
                </div>
                <div className="review-rating">
                  {[...Array(review.rating)].map((_, i) => (
                    <span key={i}>⭐</span>
                  ))}
                </div>
              </div>
              <p className="review-text">{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Reviews
