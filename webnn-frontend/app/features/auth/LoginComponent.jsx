import { useState } from "react";
import { Link } from "react-router";
import axios from "axios";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

import { EyeIcon, EyeOffIcon } from "../icons/Icons.jsx";
import Button from "../commonComponents/Button.jsx";
import Title from "../commonComponents/Title.jsx";

export default function LoginComponent() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordType, setPasswordType] = useState("password");
  const [icon, setIcon] = useState(() => EyeIcon);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const togglePassword = () => {
    if (passwordType === "password") {
      setIcon(() => EyeOffIcon); // Store function reference
      setPasswordType("text");
    } else {
      setIcon(() => EyeIcon);
      setPasswordType("password");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const loginData = {
      email: email,
      password: password,
    };

    try {
      setIsLoading(true);
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_API_URL}/auth/login/`,
        loginData,
      );

      setIsLoading(false);
      if (response.status === 200) {
        localStorage.setItem("access", response.data.access_token);
        localStorage.setItem("refresh", response.data.refresh_token);
        navigate("/");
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
          <p className="pt-7 pb-2 text-2xl text-start font-bold">Login</p>

          <hr className="my-4 pb-2 text-gray-300" />

          <form className="rounded-lg bg-white" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-3 h-42">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 rounded-2xl p-4 text-md h-12.5 focus:ring-2 focus:ring-red-700 focus:outline-none"
                placeholder="Username or email address"
                required
              />

              <div className="relative">
                <input
                  type={passwordType}
                  value={password} // Bind the password input
                  onChange={(e) => setPassword(e.target.value)} // Update password state
                  className="w-full border border-gray-300 rounded-2xl p-4 text-md h-12.5 focus:ring-2 focus:ring-red-700 focus:outline-none"
                  placeholder="Enter password"
                  required
                />

                {password.length >= 1 ? (
                  <span
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer"
                    onClick={togglePassword}
                  >
                    {icon()}
                  </span>
                ) : (
                  ""
                )}
              </div>

              <div className="text-end">
                <Link
                  to="/forgot-password"
                  className="text-end text-sm text-primary mt-1 mr-2 hover:text-secondary-200"
                >
                  Forgot your password?
                </Link>
              </div>
            </div>

            <div className="w-full flex justify-center mb-8">
              <Button
                type={"submit"}
                width={"w-1/3"}
                disabled={isLoading}
                isLoading={isLoading}
              >
                LOGIN
              </Button>
            </div>

            <div className="text-center mb-4">
              <Link
                to="/register"
                className="text-end text-sm text-primary mt-1 mr-2 hover:text-secondary-200"
              >
                Don't have an account ? Register from here.
              </Link>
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
}
