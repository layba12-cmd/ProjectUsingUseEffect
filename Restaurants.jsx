
import React, { useState, useMemo } from "react";
import restaurants from "../data/restaurants";
import RestaurantCard from "../components/RestaurantCard";

function Restaurants() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Italian",
    "Fast Food",
    "Japanese",
    "Pakistani",
    "Cafe",
    "Continental"
  ];

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((restaurant) => {
      const matchesSearch =
        restaurant.name.toLowerCase().includes(search.toLowerCase()) ||
        restaurant.cuisine.toLowerCase().includes(search.toLowerCase()) ||
        restaurant.location.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || restaurant.cuisine === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <section className="section page-section">
      <span className="eyebrow">EXPLORE & DISCOVER</span>
      <h1>Find Your Perfect Restaurant</h1>
      <p>Discover dining places for every mood and occasion.</p>

      <input
        className="search-input"
        placeholder="Search by restaurant, cuisine or location..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="filters">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? "filter active" : "filter"}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="restaurant-grid">
        {filteredRestaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant.id}
            restaurant={restaurant}
          />
        ))}
      </div>

      {filteredRestaurants.length === 0 && (
        <p className="empty-message">No restaurants found.</p>
      )}
    </section>
  );
}

export default Restaurants;
