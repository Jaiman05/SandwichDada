import { useState } from 'react'
import './FAQ.css'

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'What are your operating hours?',
      answer: 'We are open Monday to Sunday from 11:00 AM to 12:30 AM. We offer both dine-in and takeaway services.'
    },
    {
      question: 'Do you offer home delivery?',
      answer: 'Yes! We offer home delivery. You can order through our phone or popular delivery apps.'
    },
    {
      question: 'Are all items vegetarian?',
      answer: 'Yes, we currently offer a completely vegetarian menu with a variety of options to suit every taste preference.'
    },
    {
      question: 'Can I customize my sandwich?',
      answer: 'Absolutely! We encourage customization. You can add or remove ingredients, choose your bread type, and adjust spice levels.'
    },
    {
      question: 'Do you cater for parties or events?',
      answer: 'Yes, we provide catering services for parties, corporate events, and special occasions. Please contact us at least 48 hours in advance.'
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="faq">
      <div className="faq-container">
        <h2 className="section-title">
          Frequently Asked <span className="text-green">Questions</span>
        </h2>
        <p className="section-subtitle">
          Everything you need to know about Sandwich Dada
        </p>
        
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className={`faq-item ${openIndex === index ? 'active' : ''}`}>
              <button className="faq-question" onClick={() => toggleFAQ(index)}>
                <span>{faq.question}</span>
                <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
              </button>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
