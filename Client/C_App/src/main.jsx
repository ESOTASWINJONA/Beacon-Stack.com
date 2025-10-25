import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider, } from "react-router-dom";
import "./index.css";
import App from "./App";
import Services from "./Services";
import Clients from "./Clients"
import About from "./About"
import Contact from "./Contact"

const router = createBrowserRouter([
  { path: "/", element: < App /> },
  { path: "/services", element: < Services /> },
  { path: "/clients", element: < Clients /> },
  { path: "/about", element: < About /> },
  { path: "/contact", element: < Contact /> },
]);

router.subscribe((state)=> {
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
