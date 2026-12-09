
import React from "react";
import { Link } from "react-router-dom";

function RestaurantCard({ restaurant }) {
  return (
    <div className="restaurant-card">
      <img src={restaurant.image} alt={restaurant.name} />

      <div className="card-content">
        <div className="card-heading">
          <h3>{restaurant.name}</h3>
          <span>★ {restaurant.rating}</span>
        </div>

        <p>{restaurant.cuisine} · {restaurant.location}</p>
        <p className="price">{restaurant.price}</p>

        <Link to={`/restaurant/${restaurant.id}`} className="card-btn">
          View Restaurant
        </Link>
      </div>
    </div>
  );
}

export default RestaurantCard;
