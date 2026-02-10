# Ejemplo usando rutas dinámicas

Desarrollar una aplicación web en Next.js que permita navegar entre categorías de artículos electrónicos (televisiones, computadoras, ventiladores, pantallas y teléfonos), utilizando rutas dinámicas, estado de enlace activo y datos simulados locales.

## Estructura inicial
```
/app
  /layout.tsx
  /page.tsx
/components
/data
/public
```


# Modelado de los datos

| Campo         | Tipo       | Propósito                      |
| ------------- | ---------- | ------------------------------ |
| `id`          | `number`   | Identificador interno          |
| `name`        | `string`   | Nombre visible del artículo    |
| `category`    | `string`   | Categoría para filtrado y ruta |
| `slug`        | `string`   | Identificador URL-friendly     |
| `description` | `string`   | Descripción general            |
| `features`    | `string[]` | Lista de características       |
| `image`       | `string`   | Ruta relativa de imagen        |



## Definición del modelo (interface)

El modelo permite preparar el terreno para:
* Reemplazo por API
* Uso de bases de datos
* Generación estática (SSG)


```typescript
export interface ElectronicArticle {
  id: number;
  name: string;
  category: string;
  slug: string;
  description: string;
  features: string[];
  image: string;
}
```

## Datos iniciales

```ts
export const electronics: ElectronicArticle[] = [
  {
    id: 1,
    name: "Televisión LED 50\"",
    category: "televisions",
    slug: "television-led-50",
    description: "Televisión LED de 50 pulgadas con resolución 4K.",
    features: [
      "Resolución 4K",
      "Smart TV",
      "Conectividad HDMI y USB"
    ],
    image: "/images/electronics/tv.png"
  },
  {
    id: 2,
    name: "Laptop de Escritorio",
    category: "computers",
    slug: "laptop-escritorio",
    description: "Computadora portátil para uso académico y profesional.",
    features: [
      "Procesador multinúcleo",
      "16 GB RAM",
      "SSD 512 GB"
    ],
    image: "/images/electronics/computer.png"
  },
  {
    id: 3,
    name: "Ventilador de Torre",
    category: "fans",
    slug: "ventilador-torre",
    description: "Ventilador silencioso con múltiples velocidades.",
    features: [
      "Oscilación automática",
      "Bajo consumo energético",
      "Control remoto"
    ],
    image: "/images/electronics/fan.png"
  },
  {
    id: 4,
    name: "Monitor 27\"",
    category: "screens",
    slug: "monitor-27",
    description: "Monitor de alta resolución para diseño y programación.",
    features: [
      "Resolución QHD",
      "Panel IPS",
      "Frecuencia 144 Hz"
    ],
    image: "/images/electronics/screen.png"
  },
  {
    id: 5,
    name: "Teléfono Inteligente",
    category: "phones",
    slug: "telefono-inteligente",
    description: "Smartphone de gama media con alto rendimiento.",
    features: [
      "Pantalla AMOLED",
      "Cámara múltiple",
      "Conectividad 5G"
    ],
    image: "/images/electronics/phone.png"
  }
];
```

Un slug es una cadena de texto corta y amigable para humanos que sirve como identificador único de un recurso dentro de una URL.

Los **slugs** suelen seguir estas reglas para evitar errores técnicos en los navegadores:
* Minúsculas: Siempre se escriben en letras minúsculas.
* Sin espacios: Los espacios se reemplazan por guiones medios (-).
* Sin caracteres especiales: Se eliminan tildes, eñes o símbolos que no sean compatibles con una URL estándar. 
* Para buscadores: Ayuda a Google y otros motores de búsqueda a entender de qué trata la página, lo cual mejora el posicionamiento SEO.


# Navbar

Se define un componente Navbar que contiene un menú de navegación con enlaces activos, con una ruta dinámica para cada categoría y una estructura visual común a toda la aplicación.
* Se integra el menú de navegación en un único punto.

## /components/Navbar.tsx

```ts
"use client";

import Link from "next/link";

// rutas dinámicas y enlaces activos
const categories = [
  { label: "Televisiones", path: "/electronics/televisions" },
  { label: "Computadoras", path: "/electronics/computers" },
  { label: "Ventiladores", path: "/electronics/fans" },
  { label: "Pantallas", path: "/electronics/screens" },
  { label: "Teléfonos", path: "/electronics/phones" },
];

// clase Navbar
export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <ul className="flex gap-6 h-14 items-center">
          {categories.map((item) => (
            <li key={item.path}>
              <Link
                href={item.path}
                className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

```

## Ajuste en app/layout.tsx

```ts
return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-gray-100 text-gray-800`}
      >
        <Navbar />

        <main className="max-w-6xl mx-auto px-4 py-6">
          {children}
        </main>
      </body>
    </html>
  );
```

```ts
export const metadata: Metadata = {
  title: "Artículos Electrónicos",
  description: "Ejemplo de navegación con rutas dinámicas y enlaces activos",
};
```

## hook usePathname


Un hook puede definirse como:
* Un mecanismo funcional para acceder a capacidades internas de React.
* Una abstracción que permite usar estado, efectos o contexto sin clases.
* Inicia con el prefijo use


usePathname es un hook específico de Next.js (App Router) que permite:
* Obtener la ruta actual de la aplicación.
* Reaccionar automáticamente a los cambios de navegación.
* Evitar el uso manual de window.location.
* Se actualiza de forma reactiva al cambiar la URL.
* Solo puede utilizarse en Client Components.


## components/ActiveLink.tsx

```ts
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface ActiveLinkProps {
  href: string;
  children: React.ReactNode;
}

export default function ActiveLink({ href, children }: ActiveLinkProps) {
  const pathname = usePathname();

  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`text-sm font-medium transition-colors
        ${
          isActive
            ? "text-blue-600 border-b-2 border-blue-600"
            : "text-gray-700 hover:text-blue-600"
        }`}
    >
      {children}
    </Link>
  );
}


```
# Implementación de la página [category]/page.tsx

## ruta 
```
/app/electronics/[category]/page.tsx
```


```ts
import { electronics } from "@/data/electronics";
import Link from "next/link";

interface CategoryPageProps {
  params: {
    category: string;
  };
}

// recordar async await
export default  function CategoryPage({ params }: CategoryPageProps) {
  const { category } = params;

  const filteredArticles = electronics.filter(
    (item) => item.category === category
  );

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


```
## Implementación de la página /app/electronics/[category]/[slug]/page.tsx

Ejemplo de uso de rutas dinámicas:
```
/electronics/televisions/television-led-50
```

```ts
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
        Volver a la categoría
      </Link>
    </article>
  );
}
```


### find

El método **find** pertenece a los arreglos y tiene como propósito:
* Recorrer secuencialmente los elementos de un arreglo.
* Evaluar una condición lógica sobre cada elemento.
* Retornar el primer elemento que cumpla dicha condición.
* Finalizar la búsqueda inmediatamente al encontrar coincidencia.
* Retornar undefined si ningún elemento cumple la condición.

```ts
electronics.find(
  (item) =>
    item.category === category && item.slug === slug
);

Con este código, se busca:
* Un único artículo.
* Que pertenezca a una categoría específica.
* Que tenga un identificador único (slug).

```

* Al tener la variable result

```ts
const result = electronics.find(
  (item) => item.category === "phones"
);
```

* Retorna un solo objeto correspondiente al primer teléfono encontrado.
* Ignorar cualquier otro elemento posterior.
* Retorna undefined si no se encuentra ningún elemento que cumpla la condición.


### búsqueda usando find con múltiples criterios 

```ts
const result = electronics.find(
  (item) =>
    item.category === "televisions" &&
    item.slug === "television-led-50"
);
```

* Evaluar cada elemento del arreglo.
* Verificar ambas condiciones mediante el operador lógico &&.
* Retornar un único artículo, adecuado para una vista de detalle.


