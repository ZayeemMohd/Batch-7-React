const RestaurantCard = ({ resDetails,  }) => {
  const { resName, cuisine, avgRating, delieveryTime, costForTwo, imgId, location } =
    resDetails;

  console.log(cuisine);

  return (
    <div className="res-card">
      <img
        className="res-logo"
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" +
          imgId
        }
      />
      <h3 className="res-title">{resName}</h3>
      <h4 className="res-cuisines">{cuisine.join(", ")}</h4>
      <h4 className="res-ratings">⭐️ {avgRating} Stars</h4>
      <h4 className="res-delivery">
        {delieveryTime} mins | {costForTwo}
      </h4>
      <h6>{location}</h6>
    </div>
  );
};


export default RestaurantCard;