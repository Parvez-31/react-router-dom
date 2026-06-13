import { useLocation } from "react-router-dom";

const DynamicBanner = () => {
  const { pathname } = useLocation();
  console.log("Pathname:", pathname);
  const title: Record<string, string> = {
    "/about": "About",
    "/contact": "Contact",
    "/products": "Products",
  };
  return (
    <>
      <div className="bg-pink-300 py-6 text-center font-semibold text-2xl">
        {title[pathname] || ""}
      </div>
    </>
  );
};

export default DynamicBanner;
