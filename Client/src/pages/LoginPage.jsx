import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../config/api";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { useGoogleAuth } from "../config/googleAuth";
import { useTheme } from "../contexts/ThemeContext";
import { useAuth } from "../contexts/AuthContext";

const LoginPage = () => {
  const { theme } = useTheme();
  const { setUser, isLogin, setIsLogin } = useAuth();
  const navigate = useNavigate();
  const { isLoading, error, isInitialized, signInWithGoogle } = useGoogleAuth();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // TODO: handle login logic
    try {
      const res = await axios.post("/auth/login", form);
      toast.success(res.data.message);
      sessionStorage.setItem("chatUser",JSON.stringify(res.data.data));
      setUser(res.data.data);
      setForm(true);
      navigate("/chat");
    } catch (error) {
      toast.error(
        `Error ${error?.response?.status || 503} : ${
          error?.response?.data?.message || "Service unavailable"
        }`
      );
    }
  };

  // const handleGoogleLogin = () => {
  //   // TODO: handle Google login logic
  //   alert("Google login clicked! (Demo only)");
  // };

  const handleGoogleSuccess = async (userData) => {
    try {
      console.log("Google login successful:", userData);
      const res = await axios.post("/auth/googleLogin", userData);
      toast.success(res.data.message);
      sessionStorage.setItem("chatUser",JSON.stringify(res.data.data));
      setUser(res.data.data);
      setForm(true);
      navigate("/chat");
    } catch (error) {
      console.error("Error during Google login:", error);
      toast.error("Google login failed. Please try again.");
    }
  };

  const handleGoogleFailure = (error) => {
    console.error("Google login failed:", error);
    toast.error("Google login failed. Please try again.");
  };

  const handleGoogleSignIn = () => {
    signInWithGoogle(handleGoogleSuccess, handleGoogleFailure);
  };

  useEffect(() => {
    isLogin && navigate("/chat");
  });

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-base-200 to-primary/10">
      <div className="w-full max-w-md p-8 bg-base-100 rounded-2xl shadow-2xl border border-base-300">
        <h2 className="text-3xl font-extrabold mb-6 text-center text-primary">
          Login to Your Account
        </h2>
        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="input input-bordered w-full"
            required
          />
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            className="input input-bordered w-full"
            required
          />
          <button type="submit" className="btn btn-primary w-full text-lg">
            Login
          </button>
        </form>
        <div className="divider">OR</div>
        {error ? (
          <button
            className="btn btn-outline btn-error font-sans flex items-center justify-center gap-2 m-2 w-full"
            disabled
          >
            <FcGoogle className="text-xl" />
            {error}
          </button>
        ) : (
          <button
            onClick={handleGoogleSignIn}
            className="btn btn-outline font-sans flex items-center justify-center gap-2 m-2 w-full"
            disabled={!isInitialized || isLoading}
          >
            <FcGoogle className="text-xl" />
            {isLoading
              ? "Loading..."
              : isInitialized
              ? "Continue with Google"
              : "Google Auth Error"}
          </button>
        )}
        <p className="mt-6 text-center text-base text-gray-500">
          Don't have an account?{" "}
          <a
            href="/register"
            className="text-primary font-semibold hover:underline"
          >
            Register
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
