import { swiggyBaseURL } from "../utils/constants";

const RestaurantCard = ({ resDetails }) => {
  const {
    name,
    cuisines,
    avgRating,
    sla,
    costForTwo,
    cloudinaryImageId,
    areaName,
  } = resDetails;

  //   console.log(cuisine);

  return (
    <div className="res-card">
      <img className="res-logo" src={swiggyBaseURL + cloudinaryImageId} />
      <h3 className="res-title">{name}</h3>
      <h4 className="res-cuisines">{cuisines.join(", ")}</h4>
      <h4 className="res-ratings">⭐️ {avgRating} Stars</h4>
      <h4 className="res-delivery">
        {sla.delieveryTime} mins | {costForTwo}
      </h4>
      <h6>{areaName}</h6>
    </div>
  );
};

export default RestaurantCard;
