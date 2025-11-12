// src/components/ReservationForm.js
import React, { useState } from 'react';

function ReservationForm({ onAdd }) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newReservation = { name, date, time, guests };

    try {
      const res = await fetch('http://localhost:5000/api/reservations', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(newReservation),
});



      if (!res.ok) throw new Error('Failed to create reservation');

      const data = await res.json();
      onAdd(data); // Add to reservation list in parent

      // Clear form fields
      setName('');
      setDate('');
      setTime('');
      setGuests('');

      alert('✅ Reservation added successfully!');
    } catch (err) {
      console.error('❌ Error:', err);
      alert('Something went wrong. Try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />
      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Number of Guests"
        value={guests}
        onChange={(e) => setGuests(e.target.value)}
        required
        min="1"
      />
      <button type="submit">Reserve</button>
    </form>
  );
}

export default ReservationForm;
