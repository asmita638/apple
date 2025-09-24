import React from "react";
import RestaurantList from "./RestaurantList";

function Home() {
  return (
    <div style={{ background: "#fafafa", minHeight: "100vh" }}>
      <RestaurantList />
    </div>
  );
}

export default Home;