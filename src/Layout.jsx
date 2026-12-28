import { Outlet } from "react-router";
import Navber from "./Components/Navbar";
import Footer from "./Components/Footer";

const Layout = () => {
  return (
    <>
      <Navber />

      <main className="w-full">
        <Outlet />
      </main>

      <Footer />
    </>
  );
};

export default Layout;
