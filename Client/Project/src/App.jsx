import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Clients from "./pages/Clients";
import About from "./pages/About";
import Contact from "./pages/Contact";

// Layout Component
function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, // Layout wraps all pages
    children: [
      { index: true, element: <Home /> },
      { path: "services", element: <Services /> },
      { path: "clients", element: <Clients /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
    ],
  },
]);

// Scroll to top on route change
router.subscribe(() => {
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
});

function App() {
  return <RouterProvider router={router} />;
}

export default App;
