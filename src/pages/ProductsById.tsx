import { useLocation, useNavigate } from "react-router-dom";

const ProductsById = () => {
  // const [isError, setIsError] = useState("");
  // const [isTimer, setIsTimer] = useState(false);
  // const [isData, setIsData] = useState<Product | null>(null);
  // console.log(isData);

  const location = useLocation();
  console.log("Product location--: ", location);

  const navigate = useNavigate();
  // const { id } = useParams();
  //   console.log(id);
  // useEffect(() => {
  //   const fetchData = async () => {
  //     setIsTimer(true);
  //     try {
  //       const response = await fetch(`https://dummyjson.com/products/${id}`);
  //       if (!response.ok) {
  //         throw new Error("Failed to fetch");
  //       }
  //       const data: Product = await response.json();
  //       // console.log(data);
  //       setIsData(data);
  //     } catch (error: any) {
  //       //  console.log("Error:", error);
  //       setIsError(error.message);
  //     } finally {
  //       setIsTimer(false);
  //     }
  //   };

  //   if (id) {
  //     fetchData();
  //   }
  // }, [id]);
  return (
    <>
      <div className="">
        <button
          onClick={() => navigate(-1)}
          className="border border-black cursor-pointer"
        >
          Back to Products
        </button>
        {location?.state?.images.map((img: string, i: number) => (
          <img src={img} alt="product-image" key={i} />
        ))}
      </div>
    </>
  );
};

export default ProductsById;
