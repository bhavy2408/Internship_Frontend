import React from 'react'
import { useState } from 'react'

const Contact = () => {
  const [sent, setSent] = useState(false)
  const handleSubmit = (event) => {
    event.preventDefault()
    setSent(true)
    event.currentTarget.reset()
  }

  return (
    <main className="page-shell contact-page">
      <section className="page-hero">
        <span className="eyebrow">GET IN TOUCH</span>
        <h1>We’re here to help</h1>
        <p>Have a question or need help planning your stay? Send us a message.</p>
      </section>
      <section className="contact-grid">
        <div className="contact-details">
          <p><strong>Phone</strong><br />+91 98765 43210</p>
          <p><strong>Email</strong><br />hello@grandluxe.com</p>
          <p><strong>Address</strong><br />12 Sea View Road, Mumbai</p>
        </div>
        <form className="form-card" onSubmit={handleSubmit}>
          {sent && <p className="success-message">Thank you! Your message has been sent.</p>}
          <input name="name" placeholder="Your name" required />
          <input name="email" type="email" placeholder="Email address" required />
          <textarea name="message" placeholder="How can we help?" rows="5" required />
          <button className="btn btn-primary" type="submit">Send Message</button>
        </form>
      </section>
    </main>
  )
}

export default Contact
