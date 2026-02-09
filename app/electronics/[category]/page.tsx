//import { electronics } from "@/data/electronics";
import { electronics } from "@/data/electronics";
import Link from "next/link";

interface CategoryPageProps {
  params: {
    category: string;
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const { category } = params;

  console.log(category);

  const filteredArticles = electronics.filter(
    (item) => item.category === category
  );

  

  console.log( filteredArticles);


  return (
    <section>
      <h1 className="text-2xl font-semibold mb-4 capitalize">
        {category}
      </h1>

      {filteredArticles.length === 0 ? (
        <p className="text-gray-600">
          No hay artículos disponibles para esta categoría.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <Link
              key={article.id}
              href={`/electronics/${category}/${article.slug}`}
              className="border rounded-lg p-4 bg-white hover:shadow-md transition"
            >
              <h2 className="text-lg font-medium mb-2">
                {article.name}
              </h2>
              <p className="text-sm text-gray-600">
                {article.description}
              </p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
