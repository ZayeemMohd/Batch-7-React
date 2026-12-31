import { useEffect, useState } from "react";
import { menuApiURL } from "./constants";

const useFetchRestaurantMenu = (resId) => {
  const [menu, setMenu] = useState(null);

  useEffect(() => {
    callMenuAPI();
  }, []);

  async function callMenuAPI() {
    const response = await fetch(menuApiURL + resId);
    const data = await response.json();

    console.log("Menu Fetched", data);
    setMenu(data.data.cards);
  }

  return menu;
};

export default useFetchRestaurantMenu;
