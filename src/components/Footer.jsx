import useOnlineStatus from "../utils/useOnlineStatus";

const Footer = () => {

  const isOnline = useOnlineStatus();

  return (
    <div className="footer">
      <h4>© 2026 Restaurnt app. All rights reserved.</h4>
      <p>{isOnline ? "Online 🟢" : "Offline 🛑"}</p>
    </div>
  );
};


export default Footer;