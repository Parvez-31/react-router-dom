import { NavLink } from "react-router-dom";
import HERO from "../assets/hero.png";
const Header = () => {
  return (
    <>
      <nav className="flex justify-between items-center bg-amber-200">
        <img src={HERO} alt="logo-img" className="h-20 w-20" />
        <div className="flex gap-8">
          <NavLink to="/">
            {({ isActive }) => (
              <span className={isActive ? "text-red-600" : "text-green-600"}>
                Home
              </span>
            )}
          </NavLink>
          <NavLink to="/about">
            {({ isActive }) => (
              <span className={isActive ? "text-red-600" : "text-green-600"}>
                About
              </span>
            )}
          </NavLink>
          <NavLink to="/contact">
            {({ isActive }) => (
              <span className={isActive ? "text-red-600" : "text-green-600"}>
                Contact
              </span>
            )}
          </NavLink>
          <NavLink to="/Products">
            {({ isActive }) => (
              <span className={isActive ? "text-red-600" : "text-green-600"}>
                Products
              </span>
            )}
          </NavLink>
        </div>
      </nav>
    </>
  );
};

export default Header;
