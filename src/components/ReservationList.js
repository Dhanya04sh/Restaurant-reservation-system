import React from 'react';

function ReservationList({ reservations }) {
  return (
    <div style={{ padding: '1rem' }}>
      <h2>All Reservations</h2>
      {reservations.length === 0 ? (
        <p>No reservations yet.</p>
      ) : (
        <ul>
          {reservations.map((r, index) => (
            <li key={index}>
              <strong>{r.name}</strong> - {r.date} at {r.time} ({r.guests} guests)
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ReservationList;
