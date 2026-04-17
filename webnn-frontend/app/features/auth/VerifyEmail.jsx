import { useState } from "react";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import axios from "axios";

import Title from "../commonComponents/Title";
import Button from "../commonComponents/Button";

const VerifyEmailComponent = () => {
  const [otp, setOtp] = useState(0);

  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!otp || otp.length !== 6) {
      toast.error("Please enter valid OTP");
    } else {
      try {
        const response = await axios.post(
          "http://localhost:8000/api/v1/auth/verify-user/",
          { otp: otp },
        );

        if (response.status === 200) {
          navigate("/");
        }
      } catch (error) {
        toast.error(error?.response?.data?.error);
      }
    }
  };
  return (
    <div className="w-full">
      <Title />

      <section className="w-2/3 sm:w-2/3 md:w-1/2 lg:w-1/2 xl:w-1/3 m-auto h-auto mt-20">
        <div className="px-6 py-3 bg-white rounded-4xl shadow-2xl">
          <p className="pt-7 pb-2 text-2xl text-start font-bold">Verify OTP</p>

          <hr className="my-4 pb-2 text-gray-300" />

          <form className="rounded-lg bg-white" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-3 h-auto">
              <input
                type="number"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full border border-gray-300 rounded-2xl p-4 text-md h-12.5 focus:ring-2 focus:ring-red-700 focus:outline-none"
                placeholder="Enter your OTP"
              />
            </div>

            <div className="w-full relative text-center my-8">
              <Button type={"submit"} width={"w-1/3"}>
                VERIFY
              </Button>
            </div>
          </form>
        </div>

        <div className="mt-26 text-center">
          <span className="text-primary text-sm font-medium">
            Need asstistance? Send us email at Need help? <br />
            <Link to="#" className="text-primary hover:text-secondary-200">
              <strong>info@webnn.com</strong>
            </Link>
          </span>
        </div>
      </section>
    </div>
  );
};

export default VerifyEmailComponent;
