import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import EventDetails from './components/EventDetails'
import BookingForm from './components/BookingForm'
import BookingSummary from './components/BookingSummary'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export default function App(){
  const [event, setEvent] = useState(null)
  const [availableTickets, setAvailableTickets] = useState(0)
  const [bookingSummary, setBookingSummary] = useState(null)
  const [confirmation, setConfirmation] = useState(null)
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  function addToHistory(summary){
    if (!summary) return
    setHistory(prev => [{ ...summary, createdAt: new Date().toLocaleString() }, ...prev].slice(0, 4))
  }

  async function fetchEvent(){
    try {
      setLoading(true)
      setError('')
      const response = await fetch(`${API_URL}/events`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to fetch event details.')
      }

      setEvent(data)
      setAvailableTickets(Number(data.availableTickets) || 0)
      setBookingSummary(null)
      setConfirmation(null)
    } catch (err) {
      setError(err.message || 'Something went wrong while loading the event.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEvent()
  }, [])

  if (loading) {
    return (
      <div className="app">
        <Header />
        <main className="container">
          <div className="card loading-card">Loading event details...</div>
        </main>
      </div>
    )
  }

  if (!event) {
    return (
      <div className="app">
        <Header />
        <main className="container">
          <div className="card error-card">{error || 'No event data available.'}</div>
        </main>
      </div>
    )
  }

  return (
    <div className="app">
      <Header />
      <main className="container">
        <div className="left">
          <EventDetails event={event} availableTickets={availableTickets} />
          <BookingForm
            event={event}
            apiBaseUrl={API_URL}
            availableTickets={availableTickets}
            setAvailableTickets={setAvailableTickets}
            setBookingSummary={setBookingSummary}
            setConfirmation={setConfirmation}
            onBookingSuccess={fetchEvent}
            addToHistory={addToHistory}
          />
        </div>
        <div className="right">
          <BookingSummary summary={bookingSummary} confirmation={confirmation} history={history} />
        </div>
      </main>
    </div>
  )
}
