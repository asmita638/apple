import React, { useState } from "react";
import { Link } from "react-router-dom";
import restaurants from "../data/restaurants";
import SearchBar from "./SearchBar";

const RestaurantList = () => {
  const [filteredRestaurants, setFilteredRestaurants] = useState(restaurants);

  // Search function
  const handleSearch = (query) => {
    const results = restaurants.filter((r) =>
      r.name.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredRestaurants(results);
  };

  return (
    <div style={{ padding: "20px" }}>
      {/* Search Bar */}
      <SearchBar onSearch={handleSearch} />

      {/* Restaurant Grid */}
      <div className="restaurant-grid">
        {filteredRestaurants.map((restaurant) => (
          <div key={restaurant.id} className="restaurant-card">
            <img
              src={restaurant.image}
              alt={restaurant.name}
              className="restaurant-img"
            />
            <h2>{restaurant.name}</h2>
            <p>{restaurant.cuisine}</p>
            <p>⭐ {restaurant.rating} | ⏱ {restaurant.deliveryTime}</p>
            <p><b>{restaurant.price}</b></p>
            <Link to={`/restaurant/${restaurant.id}`}>
              <button>View Details</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RestaurantList;