import { Outlet } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import useOnlineStatus from "./utils/useOnlineStatus";

const AppLayout = () => {

  const isOnline = useOnlineStatus();
  return (
    <div>
      <Header />
      {isOnline ?  <Outlet /> : <div>You are offline</div>}
     
      <Footer />
    </div>
  );
};

export default AppLayout;
