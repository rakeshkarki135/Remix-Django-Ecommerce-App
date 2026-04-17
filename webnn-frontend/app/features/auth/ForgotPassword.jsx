import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

import axiosInstance from "../../utils/axiosInstance.client";
import Button from "../commonComponents/Button";
import Title from "../commonComponents/Title";

const ForgotPasswordComponent = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    setIsLoading(true);
    e.preventDefault();
    if (!email) {
      setIsLoading(false);
      toast.error("Email is required");
      return;
    }

    try {
      const response = await axiosInstance.post(
        "/auth/reset-password/request/",
        {
          email: email,
        },
      );
      setIsLoading(false);
      if (response?.status === 200) {
        const {
          data: { success, token },
        } = response;
        navigate(`/new-password/${token}/`);
        toast.success(success);
      }
    } catch (error) {
      setIsLoading(false);
      toast.error(error?.response?.data?.error);
    }
  };

  return (
    <div className="w-full">
      <Title />

      <section className="w-2/3 sm:w-2/3 md:w-1/2 lg:w-1/2 xl:w-1/3 m-auto h-auto mt-20">
        <div className="px-6 py-3 bg-white rounded-4xl shadow-2xl">
          <p className="pt-6 pb-2 text-lg text-start font-bold">
            Forgot Password
          </p>

          <p className="py-4 mb-3 text-start text-sm mr-4 text-gray-600">
            Please enter your username or email address
          </p>

          <form className="rounded-lg bg-white" onSubmit={handleSubmit}>
            <div className="mb-8">
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 rounded-2xl p-4 text-md h-12.5 focus:ring-2 focus:ring-red-700 focus:outline-none"
                placeholder="Email address"
              />
            </div>

            <div className="w-full flex justify-end mb-6">
              <Button
                width={"w-2/5"}
                type={"submit"}
                isLoading={isLoading}
                disabled={isLoading}
                text={"RESET PASSWORD"}
              >
                RESET PASSWORD
              </Button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default ForgotPasswordComponent;
