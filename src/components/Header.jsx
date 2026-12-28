import { Link } from "react-router-dom";
import { logoURL } from "../utils/constants";

const Header = () => {
  return (
    <div className="header">
      <div className="logo-container">
        <img className="header-logo" src={logoURL} />
      </div>

      <div className="search-bar">
        <input type="text" placeholder="Search for restaurants, cuisines..." />
      </div>

      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>
            {" "}
            <Link to={"/about"}>About Us</Link>
          </li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
