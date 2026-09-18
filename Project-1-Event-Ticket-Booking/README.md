# Project 1 — Internal Department Event Ticket Booking System

A full-stack event booking application that uses React for the frontend and Express + MySQL for the backend.

Features
- View live event details from the database
- Book tickets with validation
- Dynamic available ticket count
- Booking confirmation and summary
- Transaction-safe overbooking prevention
- Reset form functionality

Tech stack
- React + Vite
- Express.js
- MySQL 8+
- Node.js

Local setup
1. Create a MySQL database and import the schema:
```sql
CREATE DATABASE event_booking_db;
USE event_booking_db;
SOURCE backend/schema.sql;
```
2. Copy backend environment config:
```bash
cd Project-1-Event-Ticket-Booking/backend
copy .env.example .env
```
3. Update the values in backend/.env with your local MySQL credentials.
4. Install backend dependencies:
```bash
cd Project-1-Event-Ticket-Booking/backend
npm install
```
5. Start the backend:
```bash
npm run dev
```
6. In a second terminal, install frontend dependencies and run the app:
```bash
cd Project-1-Event-Ticket-Booking
npm install
npm run dev
```
7. Open http://localhost:5173 in the browser.

Project structure
- src/: React frontend
- backend/: Express API and MySQL connection
- backend/schema.sql: database schema and seed data
- backend/.env.example: backend configuration template

Validation rules
- Name required and basic format check
- Email required and valid format
- Department required
- Tickets must be integer >= 1 and <= available tickets

Notes
- The backend listens on http://localhost:5000/api
- The frontend reads VITE_API_URL from .env or defaults to localhost:5000
- Booking updates happen in MySQL, and the app prevents overbooking at the database layer
