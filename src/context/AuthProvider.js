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
  const [isLoading, setIsLoading] = useState(true);
  const [authToken, setAuthToken] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const token = Cookies.get("authToken");
    if (token) {
      setAuthToken(token);
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    setIsLoading(true);
    try {
      const res = await axios.post(
        `${API_URL}/login`,
        { email, password },
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      Cookies.set("authToken", res.data.access_token, { expires: 7 });
      setAuthToken(res.data.access_token);
      toast.success("Login successful");
      router.push("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name, email, password, password_confirmation) => {
    setIsLoading(true);
    try {
      const res = await axios.post(`${API_URL}/register`, {
        name,
        email,
        password,
        password_confirmation,
      });

      if (res.status !== 201) {
        toast.error("Registration failed");
        router.push("/auth?mode=register");
        return;
      }

      Cookies.set("authToken", res.data.access_token, { expires: 7 });
      setAuthToken(res.data.access_token);
      toast.success("Registration successful");
      router.push("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await axios.post(
        `${API_URL}/logout`,
        {},
        {
          headers: { Authorization: `Bearer ${authToken}` },
        }
      );
    } catch (err) {
      console.error("Logout error", err);
    } finally {
      Cookies.remove("authToken");
      setAuthToken(null);
      setIsLoading(false);
      toast.success("Logout successful");
      router.push("/");
    }
  };

  return (
    <AppContext.Provider
      value={{ login, register, logout, isLoading, authToken }}
    >
      {isLoading ? <Loader /> : children}
    </AppContext.Provider>
  );
};

export const useAuthHook = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAuthHook must be used inside AuthProvider");
  return ctx;
};
