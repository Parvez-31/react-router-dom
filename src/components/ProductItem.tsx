import { useNavigate } from "react-router-dom";
import type { ProductItemProps } from "../types/type/props.type";

const ProductItem = ({ item }: ProductItemProps) => {
  const navigate = useNavigate();
  return (
    <div>
      <div className="flex flex-col" key={item.id}>
        <section className="border border-black mb-4">
          <h1>{item.brand}</h1>
          {item.images.map((image: string, index) => (
            <img
              src={image}
              alt="product-image"
              key={index}
              className="w-20 h-20"
            />
          ))}
          <button
            onClick={() => navigate(`/products/${item.id}`,{
              state: item
            })}
            className="border border-amber-900 cursor-pointer"
          >
            view
          </button>
        </section>
      </div>
    </div>
  );
};

export default ProductItem;
