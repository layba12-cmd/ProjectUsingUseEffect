
import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import restaurants from "../data/restaurants";
import RestaurantCard from "../components/RestaurantCard";

function Home() {
  const [search, setSearch] = useState("");

  const featuredRestaurants = useMemo(() => {
    return restaurants.filter((restaurant) =>
      restaurant.name.toLowerCase().includes(search.toLowerCase()) ||
      restaurant.cuisine.toLowerCase().includes(search.toLowerCase()) ||
      restaurant.location.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">YOUR TABLE, YOUR MOMENT</span>

          <h1>Good Food.<br />Great Moments.</h1>

          <p>
            Discover beautiful restaurants, explore menus
            and reserve your perfect dining experience.
          </p>

          <Link to="/restaurants" className="main-btn">
            Explore Restaurants
          </Link>
        </div>
      </section>

      <section className="search-section">
        <div>
          <span className="eyebrow">FIND YOUR PLACE</span>
          <h2>Where would you like to dine?</h2>
        </div>

        <input
          type="text"
          placeholder="Search restaurant, cuisine or city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">HANDPICKED FOR YOU</span>
            <h2>Featured Restaurants</h2>
          </div>

          <Link to="/restaurants" className="text-link">
            View All →
          </Link>
        </div>

        <div className="restaurant-grid">
          {featuredRestaurants.slice(0, 3).map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
            />
          ))}
        </div>

        {featuredRestaurants.length === 0 && (
          <p>No restaurants found.</p>
        )}
      </section>

      <section className="booking-banner">
        <div>
          <span className="eyebrow">MAKE IT A SPECIAL ONE</span>
          <h2>Your next great meal is waiting.</h2>
          <p>Find your favorite place and reserve a table today.</p>
        </div>

        <Link to="/restaurants" className="main-btn">
          Book a Table
        </Link>
      </section>
    </div>
  );
}

export default Home;
