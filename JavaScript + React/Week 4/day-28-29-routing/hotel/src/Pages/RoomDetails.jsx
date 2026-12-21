import React from 'react'
import { Link, useParams } from 'react-router-dom'
import rooms from '../Data/Room'

const RoomDetails = () => {
  const { id } = useParams()
  const room = rooms.find((item) => item.id === Number(id))

  if (!room) {
    return (
      <main className="not-found">
        <h1>Room Not Found</h1>
        <p>Sorry, this room is not available.</p>
        <Link className="btn btn-primary" to="/rooms">Back to Rooms</Link>
      </main>
    )
  }

  return (
    <main className="room-detail-page">
      <div>
        <img src={room.image} alt={room.name} />
        <div>
          <h1>{room.name}</h1>
          <h2>₹{room.price.toLocaleString('en-IN')}/Night</h2>
          <p>{room.description}</p>
          <p>Capacity: {room.capacity} Guests</p>
          <p>Room Type: {room.type}</p>
          <p>Room Size: {room.size}</p>
          <h3>Room Facilities</h3>
          <ul>
            {room.facilities.map((facility) => (
              <li key={facility}>✓ {facility}</li>
            ))}
          </ul>
          <div className="detail-actions">
            <Link className="btn btn-primary" to="/booking" state={{ roomName: room.name }}>Book This Room</Link>
            <Link className="btn btn-outline" to="/rooms">Back to Rooms</Link>
          </div>
        </div>
      </div>
    </main>
  )
}

export default RoomDetails
