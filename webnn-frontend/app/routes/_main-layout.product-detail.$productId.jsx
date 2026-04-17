import { useLocation, useNavigate } from "react-router";
import { useCart } from "../context/CartContext";
import { useEffect, useState } from "react";

export default function ProductDetail() {
  const location = useLocation();
  const item = location.state;
  const product = item?.item;

  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(null);

  useEffect(() => {
    const accessToken = localStorage.getItem("access");
    setIsLoggedIn(!!accessToken);
  }, []);

  const handleAddToCart = () => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
    addToCart(product.id);
  };

  console.log("image in detail", product?.image);
  console.log("product in detail", product);
  product.discountedPrice = 100;
  return (
    <div className="mt-50">
      <div className="max-h-1/2 max-w-2/5 m-auto">
        <div className="h-100 min-w-fit sm:px-2 flex items-center justify-around bg-white rounded-xl shadow-xl">
          <div className="">
            <img
              className="h-60 w-80 object-contain"
              src={product?.image}
              alt={product?.name}
            />
          </div>
          <div className="flex flex-col gap-14">
            <div className="flex flex-col gap-4 relative">
              <h1 className="text-3xl font-bold">{product?.name}</h1>
              <p className="text-md text-gray-500">{product?.description}</p>
              <div className="text-2xl font-bold relative">
                {product?.discountedPrice ? (
                  <p className="flex gap-4 text-green-600">
                    <span className="line-through text-red-600">
                      Rs.{product?.price}
                    </span>
                    Rs.{product?.discountedPrice}
                  </p>
                ) : (
                  <p className="text-green-600">Rs.{product?.price}</p>
                )}
              </div>
            </div>
            <div>
              <button
                onClick={handleAddToCart}
                className="text-center text-white bg-red-500 px-5 py-4 rounded-lg hover:bg-white hover:text-red-600 hover:outline-2 hover:outline-red-600"
              >
                Add To Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
