import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">WELCOME TO GRAND LUXE</span>
          <h1>Stay somewhere<br />unforgettable.</h1>
          <p>Thoughtful luxury, warm hospitality, and beautifully designed rooms for every journey.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/rooms">Explore Rooms</Link>
            <Link className="btn btn-outline" to="/booking">Book Your Stay</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <span className="eyebrow">THE GRAND LUXE EXPERIENCE</span>
          <h2>Made for memorable stays</h2>
        </div>
        <div className="feature-grid">
          <article className="feature-card"><span>01</span><h3>Elegant Rooms</h3><p>Calm interiors and premium comfort designed around you.</p></article>
          <article className="feature-card"><span>02</span><h3>Local Dining</h3><p>Fresh flavors and carefully curated dining experiences.</p></article>
          <article className="feature-card"><span>03</span><h3>Personal Service</h3><p>Attentive care from check-in until your departure.</p></article>
        </div>
      </section>
    </main>
  )
}

export default Home
