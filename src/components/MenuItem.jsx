import { swiggyBaseURL } from "../utils/constants";

const MenuItem = ({ singleMenuDetail }) => {
  const { name, description, price, defaultPrice, imageId, ratings, isVeg } =
    singleMenuDetail;
  const itemPrice = price ?? defaultPrice;
  const rating = ratings?.aggregatedRating?.rating;
  const ratingCount = ratings?.aggregatedRating?.ratingCountV2;

  return (
    <article className="menu-item-card">
      <div className="menu-item-details">
        <div className="menu-item-heading">
          <span
            className={`menu-item-veg-indicator${isVeg ? " is-veg" : ""}`}
            aria-label={isVeg ? "Vegetarian" : "Non-vegetarian"}
          >
            <span />
          </span>
          <h2>{name}</h2>
        </div>
        <div className="menu-item-meta">
          {itemPrice != null && (
            <p className="menu-item-price">₹{itemPrice / 100}</p>
          )}
          {rating && (
            <p className="menu-item-rating">
              <span aria-hidden="true">★</span>
              {rating}
              {ratingCount && (
                <span className="menu-item-rating-count">({ratingCount})</span>
              )}
            </p>
          )}
        </div>
        {description && <p className="menu-item-description">{description}</p>}
      </div>
      {imageId && (
        <img
          src={swiggyBaseURL + imageId}
          className="menu-item-img"
          alt={name}
        />
      )}
    </article>
  );
};

export default MenuItem;



// function calculate(a, b){
//   let sum = a + b;
//   let sub = a - b;
//   let mul = a * b


// }