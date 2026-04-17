import { Link } from "react-router";
import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import { toast } from "react-toastify";
import { useSearchParams } from "react-router";

import { EyeIcon, EyeOffIcon } from "../icons/Icons";
import Button from "../commonComponents/Button";
import Title from "../commonComponents/Title";
import axiosInstance from "../../utils/axiosInstance.client";

const RegisterComponent = () => {
  const [formData, setFormData] = useState({
    email: "",
    first_name: "",
    last_name: "",
    password: "",
    confirm_password: "",
  });

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [error, setError] = useState("");
  const [passwordType, setPasswordType] = useState("password");
  const [icon, setIcon] = useState(() => EyeIcon);
  const [isLoading, setIsLoading] = useState(false);

  const BASE_URL = import.meta.env.VITE_BACKEND_API_URL;

  const togglePassword = () => {
    if (passwordType === "password") {
      setIcon(() => EyeOffIcon); // Store function reference
      setPasswordType("text");
    } else {
      setIcon(() => EyeIcon);
      setPasswordType("password");
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => {
      return {
        ...prev,
        [e.target.name]: e.target.value,
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.email ||
      !formData.first_name ||
      !formData.last_name ||
      !formData.password ||
      !formData.confirm_password
    ) {
      setError("All fields are required");
      return;
    } else {
      try {
        setIsLoading(true);
        const res = await axios.post(`${BASE_URL}/auth/user/`, formData);

        setIsLoading(false);
        const response = res.data;
        if (res.status === 201) {
          navigate("/verify/email/");
          toast.success(response.success);
        }
      } catch (error) {
        setIsLoading(false);
        toast.error(error?.response?.data?.error);
      }
    }
  };

  const handleSignInWithGoogle = useCallback(async (response) => {
    const payload = response?.credential;
    try {
      const server_response = await axios.post(`${BASE_URL}/auth/google/`, {
        access_token: payload,
      });

      const { access_token, refresh_token } = server_response?.data;
      if (server_response.status === 200) {
        if (typeof window !== "undefined") {
          localStorage.setItem("access", access_token);
          localStorage.setItem("refresh", refresh_token);
          navigate("/", { replace: true });
          // window.location.href = "/dashboard/"
        }
      }
    } catch (error) {
      toast.error(error?.response?.data?.error);
    }
  }, []);

  useEffect(() => {
    // global google
    if (typeof window !== "undefined" && window.google) {
      google.accounts.id.initialize({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        callback: handleSignInWithGoogle,
      });

      google.accounts.id.renderButton(document.getElementById("signinDiv"), {
        theme: "outline",
        size: "large",
        text: "continue_with",
        shape: "circle",
        width: "280",
      });
    }
  }, []);

  const handleSiginWithGitHub = () => {
    window.location.assign(
      `https://github.com/login/oauth/authorize/?client_id=${import.meta.env.VITE_GITHUB_CLIENT_ID}`,
    );
  };

  const sendCodeToBackend = async () => {
    if (searchParams) {
      try {
        const code = searchParams.get("code");
        const response = await axiosInstance.post("/auth/github/", {
          code: code,
        });

        const { data } = response;
        if (response.status === 200) {
          // const user = {
          //   "email" : data?.email,
          //   "name" : data?.full+_name
          // }

          localStorage.setItem("refresh", data?.refresh_token);
          localStorage.setItem("access", data?.access_token);
          //  localStorage.setItem("user", user);
          navigate("/");
        }
      } catch (error) {
        toast.error(error?.response?.data?.error);
      }
    }
  };

  useEffect(() => {
    const code = searchParams.get("code");
    if (code) {
      sendCodeToBackend();
    }
  }, [searchParams]);

  return (
    <div className="w-full">
      <Title />

      <section className="w-2/3 sm:w-2/3 md:w-1/2 lg:w-1/2 xl:w-1/3 m-auto h-auto mt-20">
        <div className="px-6 py-3 bg-white rounded-4xl shadow-2xl">
          <p className="pt-7 pb-2 text-2xl text-start font-bold">Register</p>

          {error && <p className="text-red-600 text-center">{error}</p>}

          <hr className="my-4 pb-2 text-gray-300" />

          <form
            className="rounded-lg bg-white"
            onSubmit={handleSubmit}
            method="post"
          >
            <div className="flex flex-col gap-3">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-2xl p-4 text-md h-12.5 focus:ring-2 focus:ring-red-700 focus:outline-none"
                placeholder="Email Address"
                // required
              />

              <input
                type="text"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-2xl p-4 text-md h-12.5 focus:ring-2 focus:ring-red-700 focus:outline-none"
                placeholder="First Name"
                // required
              />

              <input
                type="text"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-2xl p-4 text-md h-12.5 focus:ring-2 focus:ring-red-700 focus:outline-none"
                placeholder="Last Name"
                // required
              />

              <div className="relative">
                <input
                  type={passwordType}
                  name="password"
                  value={formData.password} // Bind the password input
                  onChange={handleChange} // Update password state
                  className="w-full border border-gray-300 rounded-2xl p-4 text-md h-12.5 focus:ring-2 focus:ring-red-700 focus:outline-none"
                  placeholder="Password"
                  // required
                />

                {formData.password.length >= 1 ? (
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

              <div className="relative">
                <input
                  type={passwordType}
                  name="confirm_password"
                  value={formData.confirm_password} // Bind the password input
                  onChange={handleChange} // Update password state
                  className="w-full border border-gray-300 rounded-2xl p-4 text-md h-12.5 focus:ring-2 focus:ring-red-700 focus:outline-none"
                  placeholder="Confirm Password"
                  // required
                />

                {formData.confirm_password.length >= 1 ? (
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

              <div className="w-full flex justify-center my-3">
                <Button
                  type={"submit"}
                  width={"w-2/3"}
                  isLoading={isLoading}
                  disabled={isLoading}
                >
                  REGISTER
                </Button>
              </div>
            </div>
          </form>
        </div>

        <h1 className="text-center my-3">Or</h1>

        <div className="w-full flex flex-col items-center gap-4">
          <div id="signinDiv" className="text-center"></div>

          <button
            type="submit"
            onClick={handleSiginWithGitHub}
            className="w-1/2 text-center text-sm border-3 border-black rounded-full bg-white py-2 hover:bg-black hover:text-white font-bold hover:border-5 hover:border-white"
          >
            SIGNUP WITH GITHUB
          </button>
        </div>

        <div className="text-center mt-8">
          <Link
            to="/login"
            className="text-end text-sm text-secondary  mr-2 hover:text-blue-900"
          >
            Already have an account ? Login from here.
          </Link>
        </div>
      </section>
    </div>
  );
};

export default RegisterComponent;
