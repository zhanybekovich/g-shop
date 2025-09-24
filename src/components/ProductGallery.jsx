"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({ product }) {
  const [selectedImage, setSelectedImage] = useState(product.images[0]);

  return (
    <div className="flex flex-col gap-4">
      {/* Большое изображение */}
      <div className="relative w-full h-[400px] rounded-xl overflow-hidden">
        <Image
          src={selectedImage}
          alt={product.name}
          fill
          className="object-contain object-center"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
      </div>

      {/* Миниатюры */}
      <div className="flex gap-2 overflow-x-auto">
        {(product.images?.length ? product.images : ["/placeholder.png"]).map(
          (image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(image)}
              className={`relative w-20 h-20 rounded-md overflow-hidden border ${
                selectedImage === image ? "border-green-600" : "border-gray-200"
              }`}
            >
              <Image
                src={image}
                alt={`${product.name} thumbnail ${index + 1}`}
                fill
                className="object-cover object-center"
                sizes="80px"
                priority
              />
            </button>
          )
        )}
      </div>
    </div>
  );
}
