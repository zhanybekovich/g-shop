"use client";
import Loader from "@/components/Loader";
import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

const AppContext = createContext(null);
const API_URL = process.env.NEXT_PUBLIC_API_URL;

if (!API_URL) {
  throw new Error("NEXT_PUBLIC_API_URL is not set");
}

export const AuthProvider = ({ children }) => {
  const [isInitializing, setIsInitializing] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [authToken, setAuthToken] = useState(null);
  const router = useRouter();

  const saveToken = (token) => {
    Cookies.set("authToken", token, { expires: 7 });
    setAuthToken(token);
  };

  useEffect(() => {
    const token = Cookies.get("authToken");
    if (token) setAuthToken(token);
    setIsInitializing(false);
  }, []);

  const handleAuth = async (endpoint, payload, successMsg) => {
    setIsLoading(true);
    try {
      const res = await axios.post(`${API_URL}/${endpoint}`, payload, {
        headers: { "Content-Type": "application/json" },
      });
      saveToken(res.data.access_token);
      toast.success(successMsg);
      router.push("/");
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "Something went wrong";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const login = (email, password) =>
    handleAuth("login", { email, password }, "Login successful");

  const register = (name, email, password, password_confirmation) =>
    handleAuth(
      "register",
      { name, email, password, password_confirmation },
      "Registration successful"
    );

  const logout = () => {
    Cookies.remove("authToken");
    setAuthToken(null);
    toast.success("Logout successful");
    router.push("/");
  };

  return (
    <AppContext.Provider
      value={{ login, register, logout, isLoading, authToken }}
    >
      {isInitializing ? <Loader /> : children}
    </AppContext.Provider>
  );
};

export const useAuthHook = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAuthHook must be used inside AuthProvider");
  return ctx;
};
