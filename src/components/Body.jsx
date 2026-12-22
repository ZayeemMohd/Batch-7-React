import { restaurantArr } from "../utils/mockData";
import RestaurantCard from "./RestaurantCard";


const Body = () => {
  return (
    <div>
      <div className="res-container">
        {restaurantArr.map((resObj) => {
          return <RestaurantCard key={resObj.id} resDetails={resObj} />;
        })}
      </div>
    </div>
  );
};

export default Body;