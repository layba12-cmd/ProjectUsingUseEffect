
import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function MyBookings() {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const allBookings = JSON.parse(
      localStorage.getItem("bookings")
    ) || [];

    const userBookings = allBookings.filter(
      (booking) => booking.userId === user.id
    );

    setBookings(userBookings);
  }, [user]);

  const cancelBooking = (id) => {
    const updatedBookings = bookings.filter(
      (booking) => booking.id !== id
    );

    localStorage.setItem(
      "bookings",
      JSON.stringify(
        (JSON.parse(localStorage.getItem("bookings")) || [])
          .filter((booking) => booking.id !== id)
      )
    );

    setBookings(updatedBookings);
  };

  return (
    <section className="section page-section">
      <span className="eyebrow">YOUR DINING PLANS</span>
      <h1>My Reservations</h1>
      <p>View and manage your restaurant bookings.</p>

      {bookings.length === 0 ? (
        <div className="empty-bookings">
          <h2>No reservations yet</h2>
          <p>Your upcoming dining experiences will appear here.</p>
          <Link to="/restaurants" className="main-btn">
            Explore Restaurants
          </Link>
        </div>
      ) : (
        <div className="booking-list">
          {bookings.map((booking) => (
            <div className="booking-card" key={booking.id}>
              <img src={booking.image} alt={booking.restaurantName} />

              <div className="booking-info">
                <h2>{booking.restaurantName}</h2>
                <p>Date: {booking.date}</p>
                <p>Time: {booking.time}</p>
                <p>Guests: {booking.guests}</p>
                <span className="status">{booking.status}</span>
              </div>

              <button
                className="cancel-btn"
                onClick={() => cancelBooking(booking.id)}
              >
                Cancel Booking
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default MyBookings;
