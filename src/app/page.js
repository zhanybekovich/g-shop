import Banners from "@/components/Banners";
import ProductCard from "@/components/ProductCard";
import { getAppInfo, getBanners, getProducts } from "@/services/apiServices";
import { ChevronsRight } from "lucide-react";
import Link from "next/link";

export async function generateMetadata() {
  // fetch post information
  const appInfo = await getAppInfo();

  return {
    title: `${appInfo.name} - E-Commerce`,
    description: appInfo.description,
  };
}

export default async function Home() {
  const banners = await getBanners();
  const products = await getProducts();
  const { homepage_top, homepage_bottom } = banners;
  return (
    <>
      <section className="hidden md:block container py-11">
        <Banners banners={homepage_top} />
      </section>
      <section className="py-11">
        <div className="container mx-auto">
          <h2 className="text-2xl md:text-3xl mb-8 font-bold text-green-600">
            Discover Products
          </h2>
          <div className="grid grid-cols-1 gap-8 md:gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mb-8">
            {products.data.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="flex justify-center">
            <Link
              href={"/products"}
              className="bg-green-600 flex items-center gap-2 text-white px-8 py-2 rounded-lg hover:bg-green-700 transition-colors duration-300"
            >
              See All Products
              <ChevronsRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
      <section className="hidden md:block container py-11">
        <Banners banners={homepage_bottom} />
      </section>
    </>
  );
}
