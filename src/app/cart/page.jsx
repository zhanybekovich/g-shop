"use client";

import { useCartStore } from "@/store/cartStore";
import { ShoppingBasket } from "lucide-react";
import Link from "next/link";

function CartPage() {
  const {
    items,
    addItem,
    decreaseItem, // ✅ правильное название
    removeItem,
    clearCart,
    totalQty,
    totalPrice,
  } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="p-10 flex items-center gap-4 justify-center text-3xl text-gray-500">
        <ShoppingBasket className="w-9 h-9" /> Your cart is empty...
      </div>
    );
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between border-b pb-2"
          >
            <div>
              <h2 className="font-semibold">{item.name}</h2>
              <p>${item.price}</p>
              <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => decreaseItem(item.id)}
                className={`px-2 py-1 rounded text-white 
    ${
      item.quantity === 1 ? "bg-gray-300 cursor-not-allowed" : "bg-yellow-500"
    }`}
                disabled={item.quantity === 1}
              >
                -
              </button>
              <button
                onClick={() => addItem(item)} // ➕ добавление
                className="px-2 py-1 bg-green-500 text-white rounded"
              >
                +
              </button>
              <button
                onClick={() => removeItem(item.id)} // ❌ удалить весь товар
                className="px-2 py-1 bg-red-500 text-white rounded"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-between items-center font-semibold">
        <span>Total items: {totalQty()}</span>
        <span>Total: ${totalPrice().toFixed(2)}</span>
      </div>

      <div className="mt-6 mb-14 flex justify-end">
        <button
          onClick={clearCart}
          className="px-4 py-2 bg-red-600 text-white rounded"
        >
          Clear Cart
        </button>
      </div>

      <div className="flex flex-col justify-center items-center gap-8 pb-8">
        <h4 className="text-3xl font-bold uppercase">Ready to checkout?</h4>
        <Link
          href="/checkout"
          className="px-4 py-2 bg-green-500 hover:bg-green-600 transition-all text-white rounded"
        >
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}

export default CartPage;
