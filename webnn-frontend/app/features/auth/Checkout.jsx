import { useState } from "react";
import { useNavigate } from "react-router";
import { useCart } from "~/context/CartContext";
import { toast } from "react-toastify";

import Button from "../commonComponents/Button";
import Title from "../commonComponents/Title";
import axiosInstance from "~/utils/axiosInstance.client";

const CheckoutComponent = () => {
  const baseUrl = import.meta.env.VITE_BACKEND_API_URL;
  const navigate = useNavigate();

  const { clearCart } = useCart();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
    paymentMethod: "COD",
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) =>
    setFormData((prev) => {
      return {
        ...prev,
        [e.target.name]: e.target.value,
      };
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { paymentMethod, ...rest } = formData;
      const response = await axiosInstance.post("/store/order/", {
        ...rest,
        payment_method: paymentMethod,
      });

      setIsLoading(false);
      if (response.status === 200) {
        toast.success("Order placed Successfully");
        clearCart();
        setTimeout(() => {
          navigate("/");
        }, 3000);
      }
    } catch (error) {
      setIsLoading(false);
      toast.error(error?.response?.data || "Error while placing order");
    }
  };

  return (
    <div className="max-w-full">
      <Title />
      <div className="max-h-screen flex justify-center p-6 mt-16">
        <div className="w-2xl bg-white p-8 rounded-2xl shadow-lg max-w-lg">
          <form
            className="rounded-lg bg-white"
            onSubmit={handleSubmit}
            method="post"
          >
            <h1 className="text-center mb-6 text-2xl font-bold">Checkout</h1>
            <div className="flex flex-col gap-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-2xl p-4 text-md h-12.5 focus:ring-2 focus:ring-red-700 focus:outline-none"
                placeholder="Full Name"
                // required
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-2xl p-4 text-md h-12.5 focus:ring-2 focus:ring-red-700 focus:outline-none"
                placeholder="Email Address"
                // required
              />

              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-2xl p-4 text-md focus:ring-2 focus:ring-red-700 focus:outline-none"
                placeholder="Full Address" // required
              ></textarea>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-2xl p-4 text-md h-12.5 focus:ring-2 focus:ring-red-700 focus:outline-none"
                placeholder="Phone Number"
                maxLength={15}
                // required
              />

              <select
                name="payment_method"
                value={formData.paymentMethod}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-2xl p-4 text-md h-12.5 focus:ring-2 focus:ring-red-700 focus:outline-none"
              >
                <option value="COD">Cash on Delivery</option>
                <option value="ONLINE_PAYMENT">Online Payment</option>
              </select>

              <div className="flex justify-center">
                <Button
                  type="submit"
                  width={"w-2/3"}
                  isisLoading={isLoading}
                  disabled={isLoading}
                >
                  Submit
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CheckoutComponent;
