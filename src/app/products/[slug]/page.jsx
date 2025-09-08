import { getProduct } from "@/services/apiServices";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ProductGallery from "@/components/ProductGallery";

export default async function ProductPage({ params }) {
  const { slug } = params;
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
        <div className="flex flex-col justify-between">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">
              <h1>{product.name}</h1>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">{product.description}</p>
            <p className="text-3xl font-semibold mb-6">${product.price}</p>
            <Button size="lg" className="w-full">
              Добавить в корзину
            </Button>
          </CardContent>
        </div>
      </Card>
    </article>
  );
}
