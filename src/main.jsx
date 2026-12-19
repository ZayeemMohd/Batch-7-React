import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

const Header = () => {
  return (
    <div className="header">
      <div className="logo-container">
        <img
          className="header-logo"
          src="https://ik.imagekit.io/acrrubsd0/Untitled%20design.png?updatedAt=1770381393453"
        />
      </div>

      <div className="search-bar">
        <input type="text" placeholder="Search for restaurants, cuisines..." />
      </div>

      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};

// props is simply an object {}. { key: true }
// props {} => {resName: "Shah Ghouse", resLocation: "ShahAliBanda", resRating: 4}

const RestaurantCard = ({resName, resLocation, resRating}) => {

  return (
    <div className="res-card">
      <img
        className="res-logo"
        src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2026/11/9/2ef41043-e529-4922-9e3b-14c7a6d1869d_140117.jpg"
      />
      <h3 className="res-title">{resName}</h3>
      <h4 className="res-cuisines">
        Biryani, Chinese, Indian, Kebabs, Tandoor
      </h4>
      <h4 className="res-ratings">⭐️ {resRating} Stars</h4>
      <h4 className="res-delivery">38 mins | ₹300 for two</h4>
      <h4 className="res-location">{resLocation}</h4>
    </div>
  );
};

const Body = () => {
  return (
    <div>
      <div className="res-container">
        <RestaurantCard resName="Shah Ghouse" resLocation="ShahAliBanda" resRating={2+2} />
        <RestaurantCard resName="Pista House" resLocation="ShahAliBanda" />
        <RestaurantCard />
        <RestaurantCard />
        <RestaurantCard />
        <RestaurantCard />
        <RestaurantCard />
        <RestaurantCard />
        <RestaurantCard />
        <RestaurantCard />
        <RestaurantCard />
        <RestaurantCard />
        <RestaurantCard />
        <RestaurantCard />
        <RestaurantCard />
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <div className="footer">
      <h4>© 2026 Restaurnt app. All rights reserved.</h4>
    </div>
  );
};

const AppLayout = () => {
  return (
    <div>
      <Header />
      <Body />
      <Footer />
    </div>
  );
};

ReactDOM.createRoot(document.querySelector("#root")).render(<AppLayout />);
