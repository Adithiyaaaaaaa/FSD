import React, { useState } from 'react'
import ErrorMessage from './ErrorMessage'

export default function BookingForm({
  event,
  apiBaseUrl,
  availableTickets,
  setAvailableTickets,
  setBookingSummary,
  setConfirmation,
  onBookingSuccess,
  addToHistory
}){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('')
  const [tickets, setTickets] = useState(1)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')

  function validate(){
    const e = {}
    if(!name.trim()) e.name = 'Name is required.'
    else if(!/^[A-Za-z .'-]{2,}$/.test(name.trim())) e.name = 'Please enter a valid name.'
    if(!email.trim()) e.email = 'Email is required.'
    else if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) e.email = 'Please enter a valid email address.'
    if(!department.trim()) e.department = 'Department is required.'
    const qty = Number(tickets)
    if(!tickets || isNaN(qty) || !Number.isInteger(qty) || qty < 1) e.tickets = 'Number of tickets must be at least 1.'
    else if(qty > availableTickets) e.tickets = `Only ${availableTickets} tickets are currently available.`
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function resetForm(){
    setName('')
    setEmail('')
    setDepartment('')
    setTickets(1)
    setErrors({})
    setSubmitError('')
    setBookingSummary(null)
    setConfirmation(null)
  }

  async function handleSubmit(ev){
    ev.preventDefault()
    setConfirmation(null)
    setBookingSummary(null)
    setSubmitError('')

    if(!validate()) return

    try {
      const response = await fetch(`${apiBaseUrl}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventId: event.id,
          name,
          email,
          department,
          tickets: Number(tickets)
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Booking failed.')
      }

      const summary = {
        bookingId: data.bookingId,
        name: data.name,
        email: data.email,
        department: data.department,
        eventName: event.name,
        tickets: data.tickets,
        ticketPrice: data.ticketPrice,
        totalAmount: data.totalAmount,
        remainingTickets: data.remainingTickets,
        status: 'Confirmed'
      }

      setAvailableTickets(data.remainingTickets)
      setBookingSummary(summary)
      setConfirmation(data.message)
      if (addToHistory) addToHistory(summary)

      if (onBookingSuccess) {
        await onBookingSuccess()
      }
    } catch (error) {
      setSubmitError(error.message || 'Booking failed. Please try again.')
    }
  }

  return (
    <div className="card" style={{marginTop:16}}>
      <h3>Book Tickets</h3>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" value={name} onChange={e=>setName(e.target.value)} />
          <ErrorMessage>{errors.name}</ErrorMessage>
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" value={email} onChange={e=>setEmail(e.target.value)} />
          <ErrorMessage>{errors.email}</ErrorMessage>
        </div>

        <div className="field">
          <label htmlFor="dept">Department</label>
          <input id="dept" value={department} onChange={e=>setDepartment(e.target.value)} />
          <ErrorMessage>{errors.department}</ErrorMessage>
        </div>

        <div className="field">
          <label htmlFor="tickets">Number of Tickets</label>
          <input id="tickets" type="number" min="1" value={tickets} onChange={e=>setTickets(e.target.value)} />
          <ErrorMessage>{errors.tickets}</ErrorMessage>
        </div>

        <div style={{display:'flex',gap:8}}>
          <button type="submit" disabled={availableTickets <= 0}>Book Ticket</button>
          <button type="button" className="secondary" onClick={resetForm}>Reset</button>
        </div>
      </form>
      {availableTickets <= 0 && <div className="error" style={{marginTop:8}}>Sold Out</div>}
      {submitError && <div className="error" style={{marginTop:8}}>{submitError}</div>}
    </div>
  )
}
