import { electronics } from "@/data/electronics";
import Link from "next/link";

interface ArticleDetailPageProps {
  params: {
    category: string;
    slug: string;
  };
}

export default async function ArticleDetailPage({
  params,
}: ArticleDetailPageProps) {
  const { category, slug } = await params;

  const article = electronics.find(
    (item) =>
      item.category === category && item.slug === slug
  );

  if (!article) {
    return (
      <p className="text-gray-600">
        Artículo no encontrado.
      </p>
    );
  }

  return (
    <article className="rounded-lg p-6 shadow-sm">
      <h1 className="text-2xl font-semibold mb-4">
        {article.name}
      </h1>

      <p className="text-gray-700 mb-4">
        {article.description}
      </p>

      <h2 className="text-lg font-medium mb-2">
        Características
      </h2>

      <ul className="list-disc list-inside text-gray-700 mb-6">
        {article.features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>

      <Link
        href={`/electronics/${category}`}
        className="text-blue-600 hover:underline text-sm"
      >
        ← Volver a la categoría
      </Link>
    </article>
  );
}
