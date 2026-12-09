
import React, { useState, useContext } from "react";
import { useParams, useNavigate, Navigate } from "react-router-dom";
import restaurants from "../data/restaurants";
import { AuthContext } from "../context/AuthContext";

function Reservation() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const restaurant = restaurants.find(
    (item) => item.id === Number(id)
  );

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState("2");
  const [error, setError] = useState("");

  if (!restaurant) {
    return <Navigate to="/restaurants" />;
  }

  const today = new Date().toLocaleDateString("en-CA");

  const handleBooking = (e) => {
    e.preventDefault();

    if (!date || !time) {
      setError("Please select a date and time.");
      return;
    }

    if (date < today) {
      setError("Please select a future date.");
      return;
    }

    const bookings = JSON.parse(
      localStorage.getItem("bookings")
    ) || [];

    const newBooking = {
      id: Date.now(),
      userId: user.id,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      image: restaurant.image,
      date,
      time,
      guests,
      status: "Confirmed"
    };

    localStorage.setItem(
      "bookings",
      JSON.stringify([...bookings, newBooking])
    );

    navigate("/bookings");
  };

  return (
    <div className="reservation-page">
      <form className="reservation-card" onSubmit={handleBooking}>
        <span className="eyebrow">BOOK YOUR EXPERIENCE</span>

        <h1>Reserve Your Table</h1>

        <p>{restaurant.name} · {restaurant.location}</p>

        <label>Select Date</label>
        <input
          type="date"
          min={today}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <label>Select Time</label>
        <select
          value={time}
          onChange={(e) => setTime(e.target.value)}
        >
          <option value="">Choose a time</option>
          <option value="12:00 PM">12:00 PM</option>
          <option value="01:00 PM">01:00 PM</option>
          <option value="02:00 PM">02:00 PM</option>
          <option value="06:00 PM">06:00 PM</option>
          <option value="07:00 PM">07:00 PM</option>
          <option value="08:00 PM">08:00 PM</option>
          <option value="09:00 PM">09:00 PM</option>
        </select>

        <label>Number of Guests</label>
        <select
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
        >
          <option value="1">1 Guest</option>
          <option value="2">2 Guests</option>
          <option value="3">3 Guests</option>
          <option value="4">4 Guests</option>
          <option value="5">5 Guests</option>
          <option value="6">6 Guests</option>
          <option value="7">7 Guests</option>
          <option value="8">8 Guests</option>
        </select>

        {error && <p className="error">{error}</p>}

        <button className="main-btn full-btn" type="submit">
          Confirm Reservation
        </button>
      </form>
    </div>
  );
}

export default Reservation;
