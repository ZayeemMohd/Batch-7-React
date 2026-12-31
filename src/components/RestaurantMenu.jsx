import { useParams } from "react-router-dom";
import RestaurantMenuInfoCard from "./RestaurantMenuInfoCard";
import RestaurantCategory from "./RestaurantCategory";
import useFetchRestaurantMenu from "../utils/useFetchRestaurantMenu";
import useCategoryFilter from "../utils/useCategoryFilter";

const RestaurantMenu = () => {
  const { resId } = useParams();
  const menu = useFetchRestaurantMenu(resId);


  if (menu == null) {
    return <div>Loading...</div>;
  }

  
  let itemCategoryArray = useCategoryFilter(menu);
  return (
    <div>
      <RestaurantMenuInfoCard infoData={menu[2].card.card.info} />

      {itemCategoryArray.map((itemCategoryObj) => {
        return (
          <RestaurantCategory
            key={itemCategoryObj?.card?.card?.categoryId}
            menuDetails={itemCategoryObj.card.card}
          />
        );
      })}
    </div>
  );
};

export default RestaurantMenu;
