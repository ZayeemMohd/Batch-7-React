import React, { useState } from "react";
import MenuItem from "./menuItem";

const RestaurantCategory = ({ menuDetails, command, setIndex }) => {
  const { title, itemCards } = menuDetails;

  let showBody = command

  function headerClickHandler() {
    // setShowBody(!showBody)
    setIndex();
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
        <span>{showBody ? "⬆️" : "⬇️"}</span>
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
