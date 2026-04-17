import { useContext, useEffect } from "react";
import { useState } from "react";
import { createContext } from "react";
import { toast } from "react-toastify";
import axiosInstance from "~/utils/axiosInstance.client";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const [total, setTotal] = useState(0);

  // fetch cart form backend
  const fetchCart = async () => {
    try {
      const response = await axiosInstance.get("/store/cart/");
      console.log("response from fetch cart", response);

      if (response?.status !== 200) {
        throw new Error("Failed to fetch cart");
      }

      const { data } = response?.data;
      setCartItems(data?.cart_items || []);
      setTotal(data?.total || 0);
      console.log("cart is fetched");
    } catch (error) {
      toast.error(error || "Failed to fetch cart");
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Add product to cart
  const addToCart = async (productId) => {
    try {
      await axiosInstance.post("/store/cart/", { product: productId });
      await fetchCart();
    } catch (error) {
      console.error("Error while adding product to cart", error);
    }
  };

  // remove product from cart
  const removeFromCart = async (itemId) => {
    try {
      await axiosInstance.delete(`/store/cart/${itemId}/`);
      await fetchCart();
    } catch (error) {
      console.error("Error removing from cart", error);
    }
  };

  // update product
  const updateQuantity = async (itemId, quantity) => {
    if (quantity < 1) {
      await removeFromCart(itemId);
      return;
    }
    try {
      await axiosInstance.patch(`/store/cart/${itemId}/`, { quantity });
      await fetchCart();
    } catch (error) {
      console.error("Error updating the quantity", error);
    }
  };

  const clearCart = () => {
    setCartItems([]);
    setTotal(0);
  };

  return (
    <CartContext.Provider
      value={{
        total,
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
