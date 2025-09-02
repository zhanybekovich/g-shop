"use client";

import { useState, useEffect } from "react";
import { getProducts } from "@/services/apiServices";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import Loader from "@/components/Loader";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    getProducts(page).then((res) => {
      setProducts(res.data);
      setMeta(res.meta);
      setLoading(false);
    });
  }, [page]);

  if (loading) return <Loader />;

  return (
    <section className="py-11">
      <div className="container mx-auto">
        <h2 className="text-2xl md:text-3xl mb-8 font-bold text-green-600">
          Discover Products
        </h2>

        {/* Сетка товаров */}
        <div className="grid grid-cols-1 gap-8 md:gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mb-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Пагинация */}
        {meta && (
          <div className="flex justify-center gap-2">
            <button
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              disabled={meta.current_page === 1}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Prev
            </button>

            {meta.links
              .filter((link) => !isNaN(link.label)) // оставляем только числа
              .map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => setPage(Number(link.label))}
                  className={`px-3 py-1 border rounded ${
                    link.active ? "bg-green-600 text-white" : ""
                  }`}
                >
                  {link.label}
                </button>
              ))}

            <button
              onClick={() =>
                setPage((prev) => Math.min(prev + 1, meta.last_page))
              }
              disabled={meta.current_page === meta.last_page}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
