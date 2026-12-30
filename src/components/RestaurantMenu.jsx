import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import RestaurantMenuInfoCard from "./RestaurantMenuInfoCard";
import RestaurantCategory from "./RestaurantCategory";

const RestaurantMenu = () => {
  const { resId } = useParams();

  const [menu, setMenu] = useState(null);

  useEffect(() => {
    callMenuAPI();
  }, []);

  async function callMenuAPI() {
    const response = await fetch(
      "https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=17.3615636&lng=78.4746645&restaurantId=" +
        resId,
    );
    const data = await response.json();

    console.log(data);
    setMenu(data.data.cards);
  }

  if (menu == null) {
    return <div>Loading...</div>;
  } else {


    console.log(menu[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards);

    let itemCategoryArray =
      menu[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter((cardObj) => {
        if (
          cardObj.card.card["@type"] ===
          "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
        ) {
          return true;
        } else {
          return false;
        }
      });

      console.log(itemCategoryArray)

      // TODO: also filter nestedItemCategory

    return (
      <div>
        <RestaurantMenuInfoCard infoData={menu[2].card.card.info} />

        {itemCategoryArray.map((itemCategoryObj)=>{
          return  <RestaurantCategory key={itemCategoryObj.card.card.categoryId} menuDetails={itemCategoryObj.card.card} />
        })}
       
      </div>
    );
  }
};

export default RestaurantMenu;
