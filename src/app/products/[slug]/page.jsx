import { getProduct } from "@/services/apiServices";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ProductGallery from "@/components/ProductGallery";
import AddToCartBtn from "@/components/AddToCartBtn";

export async function generateMetadata({ params, searchParams }, parent) {
  const slug = (await params).slug;

  // fetch post information
  const product = await getProduct(slug);

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    return <div className="p-6 text-center text-gray-500">Товар не найден</div>;
  }

  return (
    <article className="container py-10">
      <Card className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 shadow-lg rounded-2xl">
        {/* Левая часть — картинки */}
        <ProductGallery product={product} />

        {/* Правая часть — информация */}
        <div className="flex flex-col">
          <CardHeader>
            <CardTitle className="text-2xl font-bold mb-4">
              <h1>{product.name}</h1>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <p className="text-lg font-bold text-gray-900 dark:text-white">
                Category:{" "}
                <span className="text-lg  font-semibold text-green-600 dark:text-white">
                  {product.category}
                </span>
              </p>
              <p className="text-lg font-bold text-gray-900 dark:text-white">
                Brand:{" "}
                <span className="text-lg  font-semibold text-green-600 dark:text-white">
                  {product.brand}
                </span>
              </p>
            </div>

            <p className="text-gray-600 mb-4">{product.description}</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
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
            <AddToCartBtn product={product} />
          </CardContent>
        </div>
      </Card>
    </article>
  );
}
