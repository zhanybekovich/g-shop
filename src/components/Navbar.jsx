"use client";

import Link from "next/link";
import Logo from "./Logo";
import { Menu, ShoppingCart, User } from "lucide-react";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuthHook } from "@/context/AuthProvider";
import { useCartStore } from "@/store/cartStore";

export default function Navbar({ appInfo }) {
  const totalQty = useCartStore((state) => state.totalQty());

  const [menuOpen, setMenuOpen] = useState(false);
  const { authToken, logout } = useAuthHook();

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="flex items-center flex-wrap">
      <Link className="block" href="/">
        <Logo imageUrl={appInfo.logo_url} alt={appInfo.name} />
      </Link>

      <button className="bg-white ml-auto mr-3 md:hidden" onClick={toggleMenu}>
        <Menu className="text-slate-500 w-5 h-5" />
      </button>

      <nav
        className={`${
          menuOpen ? "block" : "hidden"
        } w-full md:w-auto md:block md:ml-auto md:mr-4`}
      >
        <ul className="flex flex-col items-center gap-6 text-sm mt-4 md:mt-0 md:flex-row">
          <li>
            <Link href="/" className="text-gray-500 hover:text-gray-700">
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/products"
              className="text-gray-500 hover:text-gray-700"
            >
              Shop
            </Link>
          </li>
          <li>
            <Link
              href="/about-us"
              className="text-gray-500 hover:text-gray-700"
            >
              About
            </Link>
          </li>
        </ul>
      </nav>

      <Link href={"/cart"} className="pr-4 mr-4 relative">
        <ShoppingCart className="w-5 h-5" />

        <span className="absolute -top-2 right-0 bg-green-600 w-[20px] h-[20px] rounded-full flex items-center justify-center text-xs font-medium text-white">
          {totalQty}
        </span>
      </Link>

      <div>
        <DropdownMenu>
          <DropdownMenuTrigger>
            <User className="w-4 h-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {authToken ? (
              <>
                <DropdownMenuItem asChild>
                  <Link href="/profile">Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>
                  Logout
                </DropdownMenuItem>
              </>
            ) : (
              <>
                <DropdownMenuItem asChild>
                  <Link href="/auth?mode=login">Login</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/auth?mode=register">Register</Link>
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
