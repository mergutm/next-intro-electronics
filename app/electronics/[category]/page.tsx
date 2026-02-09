      import { electronics } from "@/data/electronics";
      import Link from "next/link";
      
      interface CategoryPageProps {
        params: {
          category: string;
        };
      }
      
      export default async function CategoryPage({ params }: CategoryPageProps) {
        const { category } = await params;
      
        console.log(category);
      
        const filteredArticles = electronics.filter(
          (item) => item.category === category
        );     
        
      
        console.log( filteredArticles);
      
      
        return (
          <section>
            <h1 className="text-2xl font-semibold mb-4 capitalize text-white">
              {category}
            </h1>
            <h2 className="text-xl font-medium mb-4 capitalize text-white">
              Categoría: {category}
            </h2>
      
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
                    className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    <div className="p-4">
                      <h3 className="text-lg font-semibold mb-2">{article.name}</h3>
                      <p className="text-gray-700 text-sm">{article.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        );
      }