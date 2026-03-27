import { useState } from 'react'
import emailjs from '@emailjs/browser'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // Initialize EmailJS with your public key
      emailjs.init('ukzuoL6ScBm0_UFJ9') // Replace with your EmailJS Public Key
      
      // Send email using EmailJS
      const result = await emailjs.send(
        'service_h1cy5nd',        // Your Service ID from the screenshot
        'template_kaqpst3',       // Replace with your EmailJS Template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          from_phone: formData.phone,
          message: formData.message,
          to_name: 'Sandwich Dada',
          reply_to: formData.email
        }
      )

      console.log('Email sent successfully:', result)
      setToastMessage('✅ Message sent successfully!')
      setShowToast(true)
      setFormData({ name: '', email: '', phone: '', message: '' })
    } catch (error) {
      console.error('Failed to send email:', error)
      setToastMessage('❌ Failed to send message. Please try again.')
      setShowToast(true)
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setShowToast(false), 3000)
    }
  }

  const openLocation = () => {
    const address = 'GF 12, Shree Vijay Apartment, Near RK Center, Vijay Cross Road, Navrangpura, Ahmedabad, Gujarat 380009'
    const encodedAddress = encodeURIComponent(address)
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
    
    if (isMobile) {
      window.location.href = `https://maps.google.com/?q=${encodedAddress}`
    } else {
      window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, '_blank')
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <h2 className="section-title">
          Get in <span className="text-orange">Touch</span>
        </h2>
        <p className="section-subtitle">
          Have questions? We'd love to hear from you
        </p>
        
        <div className="contact-content">
          <div className="contact-info">
            <div className="info-card clickable" onClick={openLocation}>
              <div className="info-icon">📍</div>
              <div className="info-text">
                <h3>Visit Us</h3>
                <p>GF 12, Shree Vijay Apartment</p>
                <p>Near RK Center, Vijay Cross Road</p>
                <p>Navrangpura, Ahmedabad</p>
                <p>Gujarat - 380009</p>
                <p className="click-hint">Click to open in Google Maps</p>
              </div>
            </div>
            
            <a href="tel:+919313188217" className="info-card-link">
              <div className="info-card clickable">
                <div className="info-icon">📞</div>
                <div className="info-text">
                  <h3>Call Us</h3>
                  <p>+91-9313188217</p>
                  <p className="click-hint">Click to call</p>
                </div>
              </div>
            </a>
            
            <a href="mailto:info@sandwichdada.com" className="info-card-link">
              <div className="info-card clickable">
                <div className="info-icon">✉️</div>
                <div className="info-text">
                  <h3>Email Us</h3>
                  <p>info@sandwichdada.com</p>
                  <p className="click-hint">Click to email</p>
                </div>
              </div>
            </a>
          </div>
          
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                disabled={isSubmitting}
              />
            </div>
            
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
                disabled={isSubmitting}
              />
            </div>
            
            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
                required
                disabled={isSubmitting}
              />
            </div>
            
            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message..."
                rows="4"
                required
                disabled={isSubmitting}
              ></textarea>
            </div>
            
            <button type="submit" className="submit-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
      
      {showToast && (
        <div className="toast">
          {toastMessage}
        </div>
      )}
    </section>
  )
}

export default Contact
