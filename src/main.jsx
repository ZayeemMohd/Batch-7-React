import ReactDOM from "react-dom/client";
import "./index.css";
import AppLayout from "./AppLayout.jsx";

// step 1: import createBrowserRouter function
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import About from "./components/About.jsx";
import Error from "./components/Error.jsx";
import Contact from "./components/Contact.jsx";
import Cart from "./components/Cart.jsx";



// step 2: create config list using createBrowserRouter
const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <Error />
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/contact",
    element: <Contact />
  },
  {
    path: "/cart",
    element: <Cart />
  }
]);


// step 3: implement routing list using RouterProvider
ReactDOM.createRoot(document.querySelector("#root")).render(<RouterProvider router={appRouter}/>);
