import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import RestaurantMenuInfoCard from "./RestaurantMenuInfoCard";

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
    return (
      <div>
        <RestaurantMenuInfoCard infoData={menu[2].card.card.info} />
        
      </div>
    );
  }
};

export default RestaurantMenu;
