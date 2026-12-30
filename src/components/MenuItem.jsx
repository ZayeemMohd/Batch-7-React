import { swiggyBaseURL } from "../utils/constants";

const MenuItem = ({ singleMenuDetail }) => {
  const { name, description, price, defaultPrice, imageId, ratings, isVeg } =
    singleMenuDetail;
  return (
    <div className="menu-item-card">
      <div>
        <h1>{name}</h1>
        <p>Price: ₹{price ? price / 100 : defaultPrice / 100}</p>
        <p>
          ⭐️{ratings.aggregatedRating.rating} (
          {ratings.aggregatedRating.ratingCountV2})
        </p>
        <p>{description}</p>
      </div>
      <div>
        <img src={swiggyBaseURL + imageId} className="menu-item-img" />
      </div>
    </div>
  );
};

export default MenuItem;
