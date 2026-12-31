const useCategoryFilter = (menu) => {
    let itemCategoryArray = menu[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter((cardObj) => {
        if (
          cardObj.card.card["@type"] ===
          "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
        ) {
          return true;
        } else {
          return false;
        }
      });
      return itemCategoryArray
}

export default useCategoryFilter;