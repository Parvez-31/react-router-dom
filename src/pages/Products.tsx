import { useEffect, useState } from "react";
import type { Product } from "../types/interface/product.interface";
import ProductItem from "../components/ProductItem";

// console.log("Products module loaded");
const Products = () => {
  const [isError, setIsError] = useState("");
  const [isTimer, setIsTimer] = useState(false);
  const [isData, setIsData] = useState<Product[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      setIsTimer(true);
      try {
        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();
        // console.log(data);
        setIsData(data.products);
      } catch (error: any) {
        //  console.log("Error:", error);
        setIsError(error.message);
      } finally {
        setIsTimer(false);
      }
    };
    fetchData();
  }, []);
  //   console.log(isError);
  return (
    <>
      <h1>products</h1>
      {isError && <p>Error : {isError}</p>}
      {isTimer && <p>Loading . . .</p>}
      <div className="">
        {isData?.map((item) => (
          <ProductItem item={item} key={item.id} />
        ))}
      </div>
    </>
  );
};

export default Products;
