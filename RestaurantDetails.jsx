
import React from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import restaurants from "../data/restaurants";

function RestaurantDetails() {
  const { id } = useParams();

  const restaurant = restaurants.find(
    (item) => item.id === Number(id)
  );

  if (!restaurant) {
    return <Navigate to="/restaurants" />;
  }

  return (
    <div className="details-page">
      <img
        className="details-image"
        src={restaurant.image}
        alt={restaurant.name}
      />

      <div className="details-content">
        <span className="eyebrow">{restaurant.cuisine}</span>

        <h1>{restaurant.name}</h1>

        <p>★ {restaurant.rating} · {restaurant.location}</p>

        <p>{restaurant.description}</p>

        <h2>Our Menu</h2>

        <div className="menu-list">
          {restaurant.menu.map((item) => (
            <div className="menu-item" key={item.id}>
              <div>
                <h3>{item.name}</h3>
                <p>{item.category}</p>
              </div>

              <strong>Rs. {item.price.toLocaleString()}</strong>
            </div>
          ))}
        </div>

        <Link
          to={`/reservation/${restaurant.id}`}
          className="main-btn"
        >
          Reserve a Table
        </Link>
      </div>
    </div>
  );
}

export default RestaurantDetails;
