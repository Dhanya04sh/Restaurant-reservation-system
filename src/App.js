import React, { useState } from 'react';
import './App.css';
import ReservationForm from './components/ReservationForm';

import Header from './components/Header';

import ReservationList from './components/ReservationList';

function App() {
  const [reservations, setReservations] = useState([]);

  const addReservation = (reservation) => {
    setReservations([...reservations, reservation]);
  };

  return (
     <div
  style={{
    backgroundImage: "url('/bachhot.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  }}
>
  <div className="App">
    <Header />
    <ReservationForm onAdd={addReservation} />
    <ReservationList reservations={reservations} />
  </div>
</div>

  );
}

export default App;
