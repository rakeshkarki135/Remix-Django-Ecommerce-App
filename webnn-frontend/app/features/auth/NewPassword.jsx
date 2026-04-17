import { useState } from "react";
import { useParams } from "react-router";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

import axiosInstance from "../../utils/axiosInstance.client";
import Button from "../commonComponents/Button";
import Title from "../commonComponents/Title";

const NewPasswordComponent = () => {
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const params = useParams();
  const token = params.token;

  const newPasswordObject = {
    new_password: password,
    confirm_password: confirmPassword,
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    try {
      const response = await axiosInstance.post(
        `/auth/reset-password/${token}/`,
        newPasswordObject,
      );

      setIsLoading(false);
      if (response.status === 200) {
        navigate("/login");
        toast.success("Password Updated Successfully");
      }
    } catch (error) {
      setIsLoading(false);

      const errors = error?.response?.data;
      if (errors instanceof Object) {
        if (Object.keys(errors).length > 1) {
          Object.values(errors).forEach((error) => {
            toast.error(error[0]);
          });
        } else {
          console.log("error single", Object.values(errors));
          Object.values(errors).forEach((error) => {
            toast.error(error[0]);
          });
        }
      } else {
        toast.error(error?.response?.data?.error);
      }
    }
  };

  return (
    <div className="w-full">
      <Title />

      <section className="w-2/3 sm:w-2/3 md:w-1/2 lg:w-1/2 xl:w-1/3 m-auto h-auto mt-20">
        <div className="px-6 py-3 bg-white rounded-4xl shadow-2xl">
          <p className="pt-6 pb-4 text-1.5xl text-start font-bold">
            Create New Password
          </p>

          <form className="rounded-lg bg-white" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6 h-35">
              <input
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-2xl p-4 text-md h-12.5 focus:ring-2 focus:ring-red-700 focus:outline-none"
                placeholder="Password"
              />

              <input
                type="text"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-2xl p-4 text-md h-12.5 focus:ring-2 focus:ring-red-700 focus:outline-none"
                placeholder="ConfirmPassword"
              />
            </div>

            <div className="w-full flex justify-end mb-6 mt-2 overflow-hidden">
              <Button
                width={"w-1/3"}
                type={"submit"}
                isLoading={isLoading}
                disabled={isLoading}
              >
                SUBMIT
              </Button>
            </div>
          </form>
        </div>

        <div className="mt-26 text-center">
          <span className="text-primary text-sm font-medium">
            Need asstistance? Send us email at Need help? <br />
            <a href="#" className="text-primary hover:text-secondary-200">
              <strong>info@webnn.com</strong>
            </a>
          </span>
        </div>
      </section>
    </div>
  );
};

export default NewPasswordComponent;
