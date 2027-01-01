import { Link } from "react-router-dom";
import { logoURL } from "../utils/constants";
import useOnlineStatus from "../utils/useOnlineStatus";

const Header = () => {
  const isOnline = useOnlineStatus();

  return (
    <div className="header">
      <Link to={"/"}>
        <div className="logo-container">
          <img className="header-logo" src={logoURL} />
        </div>
      </Link>

      <div className="search-bar">
        <input type="text" placeholder="Search for restaurants, cuisines..." />
      </div>

      <div className="nav-items">
        <ul>
          <li>{isOnline ? "Online 🟢" : "Offline 🛑"}</li>
          <li>
            {" "}
            <Link to={"/"}>Home</Link>{" "}
          </li>
          <li>
            <Link to={"/about"}>About Us</Link>
          </li>
          <li>
            <Link to={"/contact"}> Contact Us </Link>
          </li>
          <li>
            <Link to={"/cart"}>Cart</Link>
          </li>
          <li>
            <Link to={"/grocery"}>Grocery</Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
