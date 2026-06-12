import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Product } from "../types/interface/product.interface";

const ProductsById = () => {
  const [isError, setIsError] = useState("");
  const [isTimer, setIsTimer] = useState(false);
  const [isData, setIsData] = useState<Product | null>(null);
    console.log(isData);

  const navigate = useNavigate();
  const { id } = useParams();
  //   console.log(id);
  useEffect(() => {
    const fetchData = async () => {
      setIsTimer(true);
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        if (!response.ok) {
          throw new Error("Failed to fetch");
        }
        const data: Product = await response.json();
        // console.log(data);
        setIsData(data);
      } catch (error: any) {
        //  console.log("Error:", error);
        setIsError(error.message);
      } finally {
        setIsTimer(false);
      }
    };

    if (id) {
      fetchData();
    }
  }, [id]);
  return (
    <>
      <div className="">
        {isError && <p>Error: {isError}</p>}
        {isTimer && <p>Loading...</p>}

        <button
          onClick={() => navigate(`/products`)}
          className="border border-black cursor-pointer"
        >
          Back to Products
        </button>
      </div>
    </>
  );
};

export default ProductsById;
