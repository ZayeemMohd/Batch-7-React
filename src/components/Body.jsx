import RestaurantCard from "./RestaurantCard";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";

const Body = () => {
  let [restaurantArr, setRestaurantArr] = useState(null);

  async function fetchRestaurantArr() {
    const response = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.3615636&lng=78.4746645",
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
              <RestaurantCard key={resObj.info.id} resDetails={resObj.info} />
            );
          })}
        </div>
      </div>
    );
  }
};

export default Body;
