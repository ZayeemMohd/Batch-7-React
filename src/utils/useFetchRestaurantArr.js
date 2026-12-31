import { restaurantArrURL } from "./constants";
import { useState, useEffect } from "react";

const useFetchRestaurantArr = () => {
  let [restaurantArr, setRestaurantArr] = useState(null);

  async function fetchRestaurantArr() {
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
      `${restaurantArrURL}lat=${userLat}&lng=${userLng}`,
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

  return restaurantArr;
};


export default useFetchRestaurantArr;