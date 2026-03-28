import React from "react";
import Image from "next/image";
import Link from "next/link";

interface Category {
  id: string;
  name: string;
  imageUrl: string;
  href: string;
}

const categories: Category[] = [
  {
    id: "fashion",
    name: "Fashion",
    imageUrl: "https://images.unsplash.com/photo-1483985988355-763728e1935b?dpr=2&h=400&w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    href: "/discovery?category=fashion",
  },
  {
    id: "music-dance",
    name: "Music & Dance",
    imageUrl: "https://images.unsplash.com/photo-1518834107812-67b0b7e58434?dpr=2&h=400&w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    href: "/discovery?category=music",
  },
  {
    id: "beauty",
    name: "Beauty",
    imageUrl: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?dpr=2&h=400&w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    href: "/discovery?category=beauty",
  },
  {
    id: "travel",
    name: "Travel",
    imageUrl: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?dpr=2&h=400&w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    href: "/discovery?category=travel",
  },
];

export function Categories() {
  return (
    <section className="py-8 md:py-12 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold font-outfit text-foreground mb-6 md:mb-8">Categories</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category) => (
            <Link key={category.id} href={category.href} className="group cursor-pointer">
              <div className="relative h-32 md:h-40 w-full rounded-xl overflow-hidden border border-border/50">
                {/* Background Image */}
                <Image
                  src={category.imageUrl}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />

                {/* Gradient Overlay for Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                {/* Category Name */}
                <div className="absolute bottom-4 left-4 z-10 transition-transform duration-300 group-hover:-translate-y-1">
                  <h3 className="text-white font-bold text-lg md:text-xl tracking-tight drop-shadow-md">
                    {category.name}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
