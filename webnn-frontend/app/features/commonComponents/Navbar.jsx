import { Link, useNavigate, useNavigation } from "react-router";
import { useCart } from "../../context/CartContext";
import { ShoppingCartIcon } from "../icons/Icons";
import { useEffect, useState } from "react";
import axiosInstance from "~/utils/axiosInstance.client";
import { toast } from "react-toastify";

const Navbar = () => {
  const { cartItems } = useCart();
  const [isLoggedIn, setIsLoggedIn] = useState(null);
  const navigate = useNavigate();
  const navigation = useNavigation();

  const cartCount =
    cartItems.length > 0
      ? cartItems.reduce((acc, item) => acc + item.quantity, 0)
      : 0;

  useEffect(() => {
    const accessToken = localStorage.getItem("access");
    setIsLoggedIn(!!accessToken);
  }, [navigation.location]);

  const handleLogout = async () => {
    const refresh = localStorage.getItem("refresh");
    const response = await axiosInstance.post("/auth/logout/", {
      refresh: refresh,
    });

    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/login");
  };

  return (
    <nav className="flex items-center justify-around gap-4 flex-wrap py-3 uppercase text-xl text-white font-bold bg-amber-600">
      <div className="hover:text-red-500 hover:shadow-red-700">
        <Link to="/">
          <img
            src="/logo.png"
            alt="logo-image"
            className="h-15 w-15 rounded-full"
          />
        </Link>
      </div>

      <div className="flex gap-15">
        <Link to="/" className="hover:text-red-500">
          Home
        </Link>
        <Link to="/about" className="hover:text-red-500">
          About
        </Link>
        <Link to="/" className="hover:text-red-500">
          Products
        </Link>
        <Link to="/contact" className="hover:text-red-500">
          Contact
        </Link>
      </div>
      <div className="flex gap-8">
        <Link to="/cart" className="">
          {/* {cartCount > 0 && <span>{cartCount}</span>} */}
          {cartCount > 0 ? (
            <div className="">
              <span className="h-5 w-7 text-center text-sm absolute top-5 ml-4 bg-red-500 rounded-full ">
                {cartCount}
              </span>
              <ShoppingCartIcon />
            </div>
          ) : (
            <ShoppingCartIcon />
          )}
        </Link>

        <div>
          {isLoggedIn === null ? null : !isLoggedIn ? (
            <div className="flex gap-3">
              <Link to="/login" className="hover:text-red-500">
                Login
              </Link>
              {"/"}
              <Link to="/register" className="hover:text-red-500">
                Register
              </Link>
            </div>
          ) : (
            <button onClick={handleLogout} className="hover:text-red-500">
              LOGOUT
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
