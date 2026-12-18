import React from "react";
import ReactDOM from "react-dom/client";

const Header = () => {
  return <div>I am Header</div>;
};

const Body = () => {
  return <div>I am Body</div>;
};

const Footer = () => {
  return <div>I am Footer</div>;
};

const AppLayout = () => {
  return <div>
    <Header />
    <Body />
    <Footer />
  </div>
}

ReactDOM.createRoot(document.querySelector("#root"))
.render(<AppLayout />);
