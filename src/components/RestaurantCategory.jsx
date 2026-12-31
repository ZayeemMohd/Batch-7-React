import React from "react";
import MenuItem from "./menuItem";

const RestaurantCategory = ({ menuDetails }) => {
  const { title, itemCards } = menuDetails;
  return (
    <div className="category-accordian">
      <div className="category-header">
        <span>
          {title} ({itemCards.length})
        </span>{" "}
        <span>⬇️</span>
      </div>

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
    </div>
  );
};

export default RestaurantCategory;
