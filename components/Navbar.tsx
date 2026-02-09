"use client";

import Link from "next/link";
import ActiveLink from "./Activelink";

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
              <ActiveLink href={item.path}>
                {item.label}
              </ActiveLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}


/**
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
 


          {categories.map((item) => (
            <li key={item.path}>
              <ActiveLink href={item.path}>
                {item.label}
              </ActiveLink>
            </li>
          ))}
 */