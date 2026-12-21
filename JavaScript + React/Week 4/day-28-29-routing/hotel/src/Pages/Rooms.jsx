import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import rooms from '../Data/Room'

const roomTypes = ['All room types', ...new Set(rooms.map((room) => room.type))]
const formatPrice = (price) => `₹${price.toLocaleString('en-IN')}`

const Rooms = () => {
  const [search, setSearch] = useState('')
  const [maxPrice, setMaxPrice] = useState(50000)
  const [roomType, setRoomType] = useState('All room types')

  const filteredRooms = rooms.filter((room) =>
    room.name.toLowerCase().includes(search.toLowerCase()) &&
    room.price <= maxPrice &&
    (roomType === 'All room types' || room.type === roomType)
  )

  return (
    <main className="rooms-page">
      <header className="rooms-heading">
        <span className="eyebrow">STAY YOUR WAY</span>
        <h1>Find your perfect room</h1>
        <p>Thoughtful spaces, warm details, and comfort for every kind of journey.</p>
      </header>

      <section className="room-filters" aria-label="Filter rooms">
        <label className="room-filter room-search" htmlFor="room-search">
          <span>Search rooms</span>
          <input id="room-search" type="search" placeholder="Try “Deluxe Room”" value={search} onChange={(event) => setSearch(event.target.value)} />
        </label>
        <label className="room-filter room-price" htmlFor="max-price">
          <span>Up to <strong>{formatPrice(maxPrice)}</strong></span>
          <input id="max-price" type="range" min="2500" max="50000" step="500" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} />
          <span className="price-range"><span>₹2,500</span><span>₹50,000+</span></span>
        </label>
        <label className="room-filter room-type" htmlFor="room-type">
          <span>Room type</span>
          <select id="room-type" value={roomType} onChange={(event) => setRoomType(event.target.value)}>
            {roomTypes.map((type) => <option key={type} value={type}>{type}</option>)}
          </select>
        </label>
      </section>

      <div className="room-results-heading">
        <h2>Our rooms</h2>
        <span>{filteredRooms.length} {filteredRooms.length === 1 ? 'room' : 'rooms'} found</span>
      </div>

      {filteredRooms.length ? (
        <section className="rooms-grid" aria-label="Available rooms">
          {filteredRooms.map((room) => (
            <article className="room-card" key={room.id}>
              <Link className="room-image-link" to={`/rooms/${room.id}`} aria-label={`View ${room.name}`}>
                <img src={room.image} alt={room.name} loading="lazy" />
                <span className="room-type-badge">{room.type}</span>
              </Link>
              <div className="room-card-content">
                <div className="room-card-title">
                  <h3>{room.name}</h3>
                  <span className="room-price-tag">{formatPrice(room.price)}<small> / night</small></span>
                </div>
                <p className="room-description">{room.description}</p>
                <div className="room-card-meta"><span>{room.size}</span><span>Up to {room.capacity} guests</span></div>
                <Link className="room-details-link" to={`/rooms/${room.id}`}>Explore room <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <div className="rooms-empty-state">
          <h2>No rooms match those filters</h2>
          <p>Try changing your search or increasing your price range.</p>
          <button className="btn btn-primary" type="button" onClick={() => { setSearch(''); setMaxPrice(50000); setRoomType('All room types') }}>Clear filters</button>
        </div>
      )}
    </main>
  )
}

export default Rooms
