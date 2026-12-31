import RestaurantCard from "./RestaurantCard";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useFetchRestaurantArr from "../utils/useFetchRestaurantArr";

const Body = () => {
  const restaurantArr = useFetchRestaurantArr();

  if (restaurantArr == null) {
    return <Shimmer />;
  }

  return (
    <div>
      <div className="res-container">
        {restaurantArr.map((resObj) => {
          return (
            <Link key={resObj.info.id} to={`/menu/${resObj.info.id}`}>
              <RestaurantCard resDetails={resObj.info} />
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Body;
