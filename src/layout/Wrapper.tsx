import { Outlet, useLocation } from "react-router-dom";
import DynamicBanner from "../components/DynamicBanner";
import Footer from "./Footer";
import Header from "./Header";

const Wrapper = () => {
  const location = useLocation();
  console.log("location: ", location);
  return (
    <>
      <Header />
      {location.pathname !== "/" && <DynamicBanner />}
      <Outlet />
      <Footer />
    </>
  );
};

export default Wrapper;
