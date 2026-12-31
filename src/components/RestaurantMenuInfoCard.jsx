import { menuPageImageBaseURL, swiggyBaseURL } from "../utils/constants";

const RestaurantMenuInfoCard = ({ infoData }) => {
  const {
    name,
    cloudinaryImageId,
    costForTwoMessage,
    cuisines,
    areaName,
    avgRating,
    availability,
    sla,
    totalRatingsString,
  } = infoData;


  console.log("Apna base url: ", menuPageImageBaseURL + cloudinaryImageId)
  return (
    <div className="menu-info-div">
      <h1>{name}</h1>
      <img
        className="menu-info-img"
        src={menuPageImageBaseURL + cloudinaryImageId}
      />
      <p>
        ⭐️ {avgRating}({totalRatingsString}) • {costForTwoMessage}
      </p>
      <p>{cuisines.join(", ")}</p>
      <p>
        {areaName} | {availability.opened == true ? "Opened ✅" : "Closed 🚨"}
      </p>
      <p>
        {sla.maxDeliveryTime}mins to {sla.minDeliveryTime}mins
      </p>
    </div>
  );
};

export default RestaurantMenuInfoCard;
