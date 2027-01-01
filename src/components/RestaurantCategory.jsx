import React, { useState } from "react";
import MenuItem from "./menuItem";

const RestaurantCategory = ({ menuDetails }) => {
  const { title, itemCards } = menuDetails;

  const [showBody, setShowBody] = useState(false);

  function headerClickHandler() {
    setShowBody(!showBody)
  }

  return (
    <div className="category-accordian">
      <div
        onClick={() => {
          headerClickHandler();
        }}
        className="category-header"
      >
        <span>
          {title} ({itemCards.length})
        </span>{" "}
        <span>⬇️</span>
      </div>

      {showBody && (
        <div className="category-body">
          {itemCards.map((elem) => {
            return (
              <MenuItem
                key={elem.card.info.id}
                singleMenuDetail={elem.card.info}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default RestaurantCategory;
