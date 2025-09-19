"use client";

import axios from "axios";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import { useCartStore } from "@/store/cartStore";
import { useState } from "react";

function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [phone, setPhone] = useState(""); // новое поле

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (items.length === 0) {
      toast.error("Cart is empty");
      return;
    }

    if (!deliveryAddress.trim()) {
      toast.error("Please enter a delivery address");
      return;
    }

    if (!phone.trim()) {
      toast.error("Please enter a phone number");
      return;
    }

    const payload = {
      items: items.map((item) => ({
        product_id: item.id,
        quantity: item.quantity,
      })),
      delivery_address: deliveryAddress,
      phone: phone, // добавили телефон
    };

    const token = Cookies.get("authToken");

    if (!token) {
      toast.error("You must be logged in to place an order");
      return;
    }

    setLoading(true);

    try {
      await axios.post("https://goshop.leader.kg/api/orders", payload, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Order placed successfully!");
      clearCart();
      setDeliveryAddress("");
      setPhone(""); // очищаем телефон
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="p-10 text-center text-gray-500">
        <p>Your cart is empty...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>

      {/* Список товаров */}
      <div className="mb-6">
        <h2 className="font-semibold mb-2">Your Items</h2>
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item.id} className="flex justify-between border-b pb-2">
              <span>
                {item.name} x {item.quantity}
              </span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-2 font-semibold flex justify-between">
          <span>Total:</span>
          <span>${totalPrice().toFixed(2)}</span>
        </div>
      </div>

      {/* Форма покупателя */}
      <form onSubmit={handlePlaceOrder} className="space-y-4">
        {/* Адрес доставки */}
        <div>
          <label className="block mb-1 font-medium">Delivery Address</label>
          <input
            type="text"
            value={deliveryAddress}
            onChange={(e) => setDeliveryAddress(e.target.value)}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Enter your delivery address"
          />
        </div>

        {/* Телефон */}
        <div>
          <label className="block mb-1 font-medium">Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="+996 700 123 456"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full px-4 py-2 rounded text-white ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Placing Order..." : "Place Order"}
        </button>
      </form>
    </div>
  );
}

export default CheckoutPage;
