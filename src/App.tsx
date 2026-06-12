// import { BrowserRouter, Route, Routes } from "react-router-dom";
// import Home from "./pages/Home";
// import About from "./pages/About";
// import Contact from "./pages/Contact";
// import Products from "./pages/Products";
// import Header from "./layout/Header";
// import Footer from "./layout/Footer";
// import NotFound from "./pages/NotFound";

import { RouterProvider } from "react-router-dom";
import Routes from "./routes/Routes";

// const App = () => {
//   return (
//     <>
//       <BrowserRouter>
//         <Header />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route path="/products" element={<Products />} />
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//         <Footer />
//       </BrowserRouter>
//     </>
//   );
// };

// export default App;

const App = () => {
  return (
    <>
      <RouterProvider router={Routes} />
    </>
  );
};

export default App;
