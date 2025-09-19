"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import toast from "react-hot-toast";

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = Cookies.get("authToken");

      if (!token) {
        toast.error("You must be logged in to view profile");
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get("https://goshop.leader.kg/api/user", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(res.data.data); // у тебя все данные внутри "data"
      } catch (err) {
        console.error(err);
        toast.error("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="p-10 text-center text-gray-500">
        Loading your profile...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="p-10 text-center text-gray-500">
        No user data available
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">My Profile</h1>

      {/* Инфо о пользователе */}
      <div className="mb-6 flex items-center space-x-4">
        {user.profile_photo_url && (
          <img
            src={user.profile_photo_url}
            alt={user.name}
            className="w-16 h-16 rounded-full object-cover"
          />
        )}
        <div>
          <p className="font-semibold">{user.name}</p>
          <p className="text-gray-600">{user.email}</p>
        </div>
      </div>

      <h2 className="text-xl font-semibold mb-4">My Orders</h2>

      {user.orders?.length === 0 ? (
        <p className="text-gray-500">You have no orders yet.</p>
      ) : (
        <div className="space-y-6">
          {user.orders
            .slice()
            .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
            .map((order) => {
              // маппинг статуса в цвет
              const statusColors = {
                pending: "bg-yellow-100 text-yellow-800",
                processing: "bg-blue-100 text-blue-800",
                completed: "bg-green-100 text-green-800",
                cancelled: "bg-red-100 text-red-800",
              };

              const statusClass =
                statusColors[order.status] || "bg-gray-100 text-gray-800";

              return (
                <div
                  key={order.id}
                  className="border rounded-lg p-4 shadow-sm bg-white"
                >
                  {/* Заголовок заказа */}
                  <div className="flex justify-between mb-2 items-center">
                    <span className="font-semibold">Order #{order.id}</span>

                    <div className="flex items-center space-x-2">
                      <span
                        className={`px-2 py-1 text-xs rounded ${statusClass}`}
                      >
                        {order.status}
                      </span>
                      <span className="text-sm text-gray-500">
                        {new Date(order.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  {order.notes && (
                    <p className="text-sm text-gray-500 mb-2">
                      Notes: {order.notes}
                    </p>
                  )}

                  {/* Список товаров */}
                  <ul className="divide-y text-sm">
                    {order.items.map((item) => (
                      <li
                        key={item.id}
                        className="flex justify-between py-2 items-center"
                      >
                        <div className="flex items-center space-x-3">
                          {item.product?.thumbnail_url && (
                            <img
                              src={item.product.thumbnail_url}
                              alt={item.product.name}
                              className="w-12 h-12 object-cover rounded"
                            />
                          )}
                          <div>
                            <p className="font-medium">{item.product?.name}</p>
                            <p className="text-gray-500">
                              {item.quantity} × ${item.unit_price}
                            </p>
                          </div>
                        </div>
                        <span className="font-semibold">
                          $
                          {(Number(item.unit_price) * item.quantity).toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Итог */}
                  <div className="mt-3 flex justify-between font-semibold">
                    <span>Total:</span>
                    <span>${order.total_price}</span>
                  </div>
                </div>
              );
            })}
        </div>
      )}
    </div>
  );
}

export default Profile;
