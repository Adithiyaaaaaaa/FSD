require('dotenv').config()
const express = require('express')
const cors = require('cors')
const pool = require('./db')

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.get('/api/health', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT 1 AS ok')
    res.json({ status: 'ok', db: rows[0]?.ok === 1 })
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message })
  }
})

app.get('/api/events', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, event_name AS name, department_name AS department, event_datetime AS dateTime, venue, ticket_price AS ticketPrice, available_tickets AS availableTickets, total_tickets AS totalTickets FROM events ORDER BY id DESC LIMIT 1'
    )

    if (!rows.length) {
      return res.status(404).json({ message: 'No event found.' })
    }

    const event = rows[0]
    event.dateTime = new Date(event.dateTime).toISOString().slice(0, 16).replace('T', ' ')
    res.json(event)
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch event details.', error: error.message })
  }
})

app.post('/api/bookings', async (req, res) => {
  const { eventId, name, email, department, tickets } = req.body || {}
  const qty = Number(tickets)

  if (!eventId || !name || !email || !department || !Number.isInteger(qty) || qty < 1) {
    return res.status(400).json({ message: 'Please provide valid booking details.' })
  }

  const normalizedName = String(name).trim()
  const normalizedEmail = String(email).trim()
  const normalizedDepartment = String(department).trim()

  if (!/^[A-Za-z .'-]{2,}$/.test(normalizedName)) {
    return res.status(400).json({ message: 'Please enter a valid name.' })
  }

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(normalizedEmail)) {
    return res.status(400).json({ message: 'Please enter a valid email address.' })
  }

  if (!normalizedDepartment) {
    return res.status(400).json({ message: 'Department is required.' })
  }

  const connection = await pool.getConnection()

  try {
    await connection.beginTransaction()

    const [eventRows] = await connection.query(
      'SELECT id, ticket_price AS ticketPrice, available_tickets AS availableTickets FROM events WHERE id = ?',
      [eventId]
    )

    if (!eventRows.length) {
      await connection.rollback()
      return res.status(404).json({ message: 'Event not found.' })
    }

    const event = eventRows[0]

    if (qty > event.availableTickets) {
      await connection.rollback()
      return res.status(400).json({
        message: `Only ${event.availableTickets} tickets are currently available.`
      })
    }

    const totalAmount = Number(event.ticketPrice) * qty

    const [bookingResult] = await connection.query(
      `INSERT INTO bookings (event_id, name, email, department, tickets_booked, total_amount)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [eventId, normalizedName, normalizedEmail, normalizedDepartment, qty, totalAmount]
    )

    const [updateResult] = await connection.query(
      'UPDATE events SET available_tickets = available_tickets - ? WHERE id = ?',
      [qty, eventId]
    )

    if (!updateResult.affectedRows) {
      await connection.rollback()
      return res.status(400).json({ message: 'Booking failed due to inventory update issue.' })
    }

    await connection.commit()

    const remaining = Math.max(0, Number(event.availableTickets) - qty)

    res.status(201).json({
      bookingId: `BK${bookingResult.insertId}`,
      eventId,
      name: normalizedName,
      email: normalizedEmail,
      department: normalizedDepartment,
      tickets: qty,
      ticketPrice: Number(event.ticketPrice),
      totalAmount,
      remainingTickets: remaining,
      message: 'Booking confirmed successfully.'
    })
  } catch (error) {
    await connection.rollback()
    res.status(500).json({ message: 'Booking could not be completed.', error: error.message })
  } finally {
    connection.release()
  }
})

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found.' })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
