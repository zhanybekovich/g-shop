import { DollarSign, ShoppingBasket } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function ProductCard({ product }) {
  return (
    <div className="w-full bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
      <Link href={product.slug}>
        <Image
          className="p-8 object-contain rounded-t-lg mx-auto"
          src={product.thumbnail_url}
          alt={product.name}
          width={180}
          height={180}
        />
      </Link>
      <div className="px-5 pb-5 min-h-[230px] flex flex-col justify-between">
        <Link href={product.slug}>
          <h5 className="text-lg font-semibold tracking-tight text-gray-900 hover:text-green-600 transition-colors duration-300 mb-4 dark:text-white">
            {product.name}
          </h5>
        </Link>
        <div className="flex flex-col gap-4">
          <p className="text-lg font-bold text-gray-900 dark:text-white">
            Category:{" "}
            <span className="text-lg  font-semibold text-green-600 dark:text-white">
              {product.category}
            </span>
          </p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            Price:{" "}
            <span
              className={`text-2xl font-bold text-green-600 dark:text-white mr-6 ${
                product.sale_price && "line-through text-red-600"
              }`}
            >
              ${product.price}
            </span>
            {product.sale_price && (
              <span className="text-3xl font-bold text-green-600 dark:text-white">
                ${product.sale_price}
              </span>
            )}
          </p>

          <Link
            href={product.slug}
            className="flex items-center justify-center gap-2 text-white w-full bg-green-600 hover:bg-green-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center transition-colors duration-300"
          >
            <ShoppingBasket />
            Add to cart
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
