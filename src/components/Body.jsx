import RestaurantCard from "./RestaurantCard";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
// import { restaurantsAPIURL } from "../utils/constants";

const Body = () => {
  let [restaurantArr, setRestaurantArr] = useState(null);

  async function fetchRestaurantArr() {
    
    // TODO: fetch user location using browser's Geo location api: get lat and lng attch to the swiggy url end
    
    const getPosition = (options = {}) => {
      return new Promise((resolve, reject) => {
        if (!("geolocation" in navigator)) {
          reject(new Error("Geolocation is not supported by your browser."));
          return;
        }
        navigator.geolocation.getCurrentPosition(resolve, reject, options);
      });
    };


    const position = await getPosition({
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0,
    });

    const { latitude, longitude } = position.coords;

    console.log(latitude, longitude);

    const userLat = latitude;
    const userLng = longitude;

    const response = await fetch(
      `https://proxy.corsfix.com/?https://www.swiggy.com/dapi/restaurants/list/v5?lat=${userLat}&lng=${userLng}`,
    );
    const data = await response.json();

    setRestaurantArr(
      data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants,
    );
  }

  useEffect(() => {
    fetchRestaurantArr();
  }, []);

  if (restaurantArr == null) {
    return <Shimmer />;
  } else {
    return (
      <div>
        <div className="res-container">
          {restaurantArr.map((resObj) => {
            console.log(resObj);
            return (
             <Link key={resObj.info.id} to={`/menu/${resObj.info.id}`}> <RestaurantCard  resDetails={resObj.info} /> </Link> 
            );
          })}
        </div>
      </div>
    );
  }
};

export default Body;
