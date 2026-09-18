import React from 'react'

export default function EventDetails({event, availableTickets}){
  return (
    <div className="card event-panel">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:16,marginBottom:8}}>
        <span className="status-pill">Live Event</span>
        <span className="ticket-pill">{availableTickets > 0 ? `${availableTickets} left` : 'Sold Out'}</span>
      </div>
      <h2>{event.name}</h2>
      <p className="muted">{event.department}</p>
      <div className="summary-row"><strong>Date & Time:</strong> <span>{event.dateTime}</span></div>
      <div className="summary-row"><strong>Venue:</strong> <span>{event.venue}</span></div>
      <div className="summary-row"><strong>Ticket Price:</strong> <span>₹{event.ticketPrice}</span></div>
      <div className="summary-row"><strong>Available Tickets:</strong> <span>{availableTickets > 0 ? availableTickets : 'Sold Out'}</span></div>
    </div>
  )
}
