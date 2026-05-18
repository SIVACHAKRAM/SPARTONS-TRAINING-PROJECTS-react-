import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

// Root layout component
// Contains common UI (Navbar) and renders child routes via Outlet
export default function App() {
  return (
    <>
     {/* Common navigation bar visible on all pages */}
      <Navbar />
     {/* Renders the matched child route component */} 
      <Outlet />
    </>
  );
}
