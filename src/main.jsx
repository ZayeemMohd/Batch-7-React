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

//  props = {
//             resDetails: {
//                         resName: "Paradise",
//                         cuisine: ["Biryani", "Chinese", "Mughlai", "Tandoor"],
//                         avgRating: 4.2,
//                         delieveryTime: 38,
//                         costForTwo: 300,
//                         imgId: "ggbuknqzqc4qoqfnl2cr"
//                       },
//             key: "1"
//           }

const RestaurantCard = ({ resDetails }) => {
  const { resName, cuisine, avgRating, delieveryTime, costForTwo, imgId } =
    resDetails;

  return (
    <div className="res-card">
      <img
        className="res-logo"
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" +
          imgId
        }
      />
      <h3 className="res-title">{resName}</h3>
      <h4 className="res-cuisines">{cuisine}</h4>
      <h4 className="res-ratings">⭐️ {avgRating} Stars</h4>
      <h4 className="res-delivery">
        {delieveryTime} mins | ₹{costForTwo} for two
      </h4>
    </div>
  );
};

let resObj1 = {
  resName: "Paradise",
  cuisine: ["Biryani", "Chinese", "Mughlai", "Tandoor"],
  avgRating: 4.2,
  delieveryTime: 38,
  costForTwo: 300,
  imgId: "ggbuknqzqc4qoqfnl2cr",
};

const resObj2 = {
  resName: "Imperial Multicuisine Restaurant",
  cuisine: ["North Indian", "Chinese", "Continental"],
  avgRating: 4.1,
  delieveryTime: 42,
  costForTwo: 450,
  imgId: "rqlwvsmzcfxbg9u6ajgm",
};

const resObj3 = {
  resName: "Hotel Shadab",
  cuisine: ["Biryani", "Chinese"],
  avgRating: 4.2,
  delieveryTime: 40,
  costForTwo: 350,
  imgId:
    "RX_THUMBNAIL/IMAGES/VENDOR/2026/8/26/4c3f9984-af4a-4503-8d4d-5ca1e02a52b5_88440.jpg",
};

const resObj4 = {
  id: "40377",
  resName: "Lucky Restaurant",
  cuisine: ["Biryani", "Tandoor"],
  avgRating: 4.3,
  delieveryTime: 36,
  costForTwo: "₹300 for two",
  imgId: "uvapcfajlsbctskdhuhl",
  location: "Santosh Nagar",
};

const Body = () => {
  return (
    <div>
      <div className="res-container">
        <RestaurantCard resDetails={resObj1} />
        <RestaurantCard resDetails={resObj2} />
        <RestaurantCard resDetails={resObj3} />
        <RestaurantCard resDetails={resObj4} />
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
