import React from "react";
import { useParams } from "react-router-dom";
import restaurants from "../data/restaurants";

const RestaurantDetails = () => {
  const { id } = useParams();
  const restaurant = restaurants.find((r) => r.id === parseInt(id));

  if (!restaurant) {
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Restaurant not found!</h2>;
  }

  return (
    <div style={{ maxWidth: "800px", margin: "30px auto", padding: "20px", background: "#fff", borderRadius: "10px", boxShadow: "0px 4px 10px rgba(0,0,0,0.1)" }}>
      <img src={restaurant.image} alt={restaurant.name} style={{ width: "100%", height: "400px", objectFit: "cover", borderRadius: "10px" }} />
      <h1 style={{ marginTop: "20px" }}>{restaurant.name}</h1>
      <p><b>Cuisine:</b> {restaurant.cuisine}</p>
      <p><b>Rating:</b> ⭐ {restaurant.rating}</p>
      <p><b>Delivery Time:</b> {restaurant.deliveryTime}</p>
      <p><b>Price:</b> {restaurant.price}</p>
      <p style={{ margin: "15px 0" }}>{restaurant.description}</p>
      <button>Add to Cart 🛒</button>
    </div>
  );
};

export default RestaurantDetails;