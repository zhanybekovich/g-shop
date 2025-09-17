"use client";

import { ShoppingBasket } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import toast from "react-hot-toast";

function AddToCartBtn({ product }) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAdd = () => {
    addItem(product);
    toast.success(`${product.name} added to cart!`);
  };
  return (
    <button
      onClick={handleAdd}
      className="flex items-center justify-center gap-2 text-white w-full bg-green-600 hover:bg-green-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center transition-colors duration-300"
    >
      <ShoppingBasket />
      Add to cart
    </button>
  );
}
export default AddToCartBtn;
