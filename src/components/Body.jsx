import RestaurantCard from "./RestaurantCard";
import { useState } from "react";
import Shimmer from "./Shimmer";

const Body = () => {
  return (
    // <Shimmer />

    <div>20 Restaunts</div>

    //   <div>
    //   <button
    //     onClick={() => {
    //       console.log("button clicked");

    //       const filteredArr = restaurantArr.filter((resObj) => {
    //         if (resObj.avgRating > 4.2) {
    //           return true;
    //         } else {
    //           return false;
    //         }
    //       });

    //       // console.log(filteredArr);

    //       // restaurantArr = filteredArr;
    //       setRestaurantArr(filteredArr)

    //     }}
    //   >
    //     Filter Top Rated Restaurants
    //   </button>

    //   <div className="res-container">
    //     {console.log(restaurantArr)}
    //     {restaurantArr.map((resObj) => {
    //       return <RestaurantCard key={resObj.id} resDetails={resObj} />;
    //     })}
    //   </div>
    // </div>
  );
};

export default Body;
