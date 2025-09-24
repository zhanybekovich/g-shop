import { getPage } from "@/services/apiServices";

export async function generateMetadata({ params, searchParams }, parent) {
  const slug = (await params).slug;

  // fetch post information
  const page = await getPage(slug);

  return {
    title: page.title,
    description: page.description,
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const page = await getPage(slug);

  return (
    <article>
      <div className="py-11 min-h-32 bg-green-600 bg-center bg-cover mb-8">
        <h1 className="text-2xl text-white md:text-4xl font-bold text-center">
          {page.title}
        </h1>
      </div>

      <div className="container">
        <div
          className="prose prose-lg max-w-[80%] w-full mx-auto pb-8"
          dangerouslySetInnerHTML={{ __html: page.content }}
        />
      </div>
    </article>
  );
}
