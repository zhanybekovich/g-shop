"use client";
import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useAuthHook } from "@/context/AuthProvider";
import Loader from "@/components/Loader";

const Auth = () => {
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode");
  const [isLogin, setIsLogin] = useState(mode === "login");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const router = useRouter();
  const { login, register, authToken, isLoading } = useAuthHook();

  useEffect(() => {
    setIsLogin(mode === "login");
  }, [mode]);

  useEffect(() => {
    if (authToken) {
      router.push("/");
      return;
    }
  }, [authToken]);

  const handleOnChangeInput = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (isLogin) {
      try {
        await login(formData.email, formData.password);
      } catch (error) {
        console.log(`Authentication error ${error}`);
      }
    } else {
      try {
        await register(
          formData.name,
          formData.email,
          formData.password,
          formData.password_confirmation
        );
      } catch (error) {
        console.log(`Registration error ${error}`);
      }
    }
  };

  return (
    <div className="max-w-[450px] mx-auto py-16 px-4 relative">
      {isLoading && (
        <div className="absolute inset-0 bg-white/60 flex items-center justify-center z-10 w-full">
          <Loader />
        </div>
      )}

      <h1 className="text-2xl font-bold text-center text-green-600 mb-8">
        {isLogin ? "Login" : "Registration"}
      </h1>

      <form
        onSubmit={handleFormSubmit}
        className="flex flex-col gap-8 relative z-0"
      >
        {!isLogin && (
          <input
            className="border p-2 rounded-sm focus:outline-green-600"
            name="name"
            value={formData.name}
            onChange={handleOnChangeInput}
            type="text"
            placeholder="Full Name"
            required
          />
        )}

        <input
          className="border p-2 rounded-sm focus:outline-green-600"
          name="email"
          value={formData.email}
          onChange={handleOnChangeInput}
          type="email"
          placeholder="Email"
          required
        />
        <input
          className="border p-2 rounded-sm focus:outline-green-600"
          name="password"
          value={formData.password}
          onChange={handleOnChangeInput}
          type="password"
          placeholder="Password"
          required
        />
        {!isLogin && (
          <input
            className="border p-2 rounded-sm focus:outline-green-600"
            name="password_confirmation"
            value={formData.password_confirmation}
            onChange={handleOnChangeInput}
            type="password"
            placeholder="Confirm Password"
            required
          />
        )}

        <button
          className="bg-green-600 self-center px-16 py-2 text-white rounded-sm font-medium hover:bg-green-500 transition-colors duration-200 ease-in-out mb-8 disabled:opacity-50"
          type="submit"
          disabled={isLoading}
        >
          {isLogin ? "Login" : "Register"}
        </button>
      </form>

      <p className="text-center">
        {isLogin ? "Don't have an account? " : "Already have an account? "}
        <span
          onClick={() => setIsLogin(!isLogin)}
          className="text-green-600 hover:text-green-500 transition-colors duration-200 ease-in-out font-medium underline cursor-pointer"
        >
          {isLogin ? "Register" : "Login"}
        </span>
      </p>
    </div>
  );
};

export default Auth;
