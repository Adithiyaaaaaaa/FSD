import React from 'react'

export default function BookingSummary({summary, confirmation, history = []}){
  if(!summary) return (
    <div className="card">
      <h3>Booking Summary</h3>
      <div className="empty-state">
        <div className="empty-icon">🎫</div>
        <p className="muted">No booking yet.</p>
      </div>
      {history.length > 0 && (
        <div className="history-block">
          <h4>Recent Bookings</h4>
          {history.map((item, idx) => (
            <div key={`${item.bookingId}-${idx}`} className="history-item">
              <div><strong>{item.bookingId}</strong></div>
              <div>{item.name}</div>
              <div>{item.tickets} ticket(s)</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <div className="card summary-card">
      <div className="success-banner">
        <span className="success-icon">✓</span>
        <div>
          <strong>Booking Successful</strong>
          <div>{confirmation}</div>
        </div>
      </div>

      <div className="summary-box">
        <div className="summary-row"><strong>Name:</strong> <span>{summary.name}</span></div>
        <div className="summary-row"><strong>Event:</strong> <span>{summary.eventName}</span></div>
        <div className="summary-row"><strong>Tickets Booked:</strong> <span>{summary.tickets}</span></div>
        <div className="summary-row"><strong>Ticket Price:</strong> <span>₹{summary.ticketPrice}</span></div>
        <div className="summary-row"><strong>Total Amount:</strong> <span>₹{summary.totalAmount}</span></div>
        <div className="summary-row"><strong>Booking ID:</strong> <span>{summary.bookingId}</span></div>
        <div className="summary-row"><strong>Remaining Tickets:</strong> <span>{summary.remainingTickets}</span></div>
      </div>

      <div className="history-block">
        <h4>Recent Bookings</h4>
        {history.length === 0 ? (
          <p className="muted">Your recent bookings will appear here.</p>
        ) : (
          history.map((item, idx) => (
            <div key={`${item.bookingId}-${idx}`} className="history-item">
              <div className="history-top">
                <strong>{item.bookingId}</strong>
                <span className="mini-badge">{item.status}</span>
              </div>
              <div>{item.name}</div>
              <div>{item.tickets} ticket(s) • ₹{item.totalAmount}</div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
