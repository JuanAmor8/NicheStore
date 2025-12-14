import { Suspense } from "react";
import { Metadata } from "next";
import { db } from "@/lib/db";

// Forzar renderizado dinámico - esta página necesita datos de la BD
export const dynamic = "force-dynamic";
import { ProductCard } from "@/components/shop/product-card";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Productos",
  description: "Explora nuestra colección de accesorios tecnológicos premium para desarrolladores.",
};

interface ProductsPageProps {
  searchParams: {
    category?: string;
    featured?: string;
    search?: string;
  };
}

async function getProducts(filters: ProductsPageProps["searchParams"]) {
  const where = {
    active: true,
    ...(filters.category && {
      category: {
        slug: filters.category,
      },
    }),
    ...(filters.featured === "true" && {
      featured: true,
    }),
    ...(filters.search && {
      OR: [
        { name: { contains: filters.search, mode: "insensitive" as const } },
        { description: { contains: filters.search, mode: "insensitive" as const } },
      ],
    }),
  };

  return db.product.findMany({
    where,
    include: {
      category: true,
    },
    orderBy: [
      { featured: "desc" },
      { createdAt: "desc" },
    ],
  });
}

async function getCategories() {
  return db.category.findMany({
    orderBy: { name: "asc" },
  });
}

function ProductsGridSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-lg border">
          <Skeleton className="aspect-square w-full" />
          <div className="p-4">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="mt-2 h-5 w-full" />
            <Skeleton className="mt-2 h-6 w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}

async function ProductsGrid({ searchParams }: ProductsPageProps) {
  const products = await getProducts(searchParams);

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="rounded-full bg-muted p-6">
          <svg
            className="h-12 w-12 text-muted-foreground"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
            />
          </svg>
        </div>
        <h3 className="mt-4 text-lg font-semibold">No hay productos</h3>
        <p className="mt-2 text-muted-foreground">
          No encontramos productos con los filtros seleccionados.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product, index) => (
        <div
          key={product.id}
          className="opacity-0 animate-fade-in"
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const categories = await getCategories();
  const activeCategory = searchParams.category;

  return (
    <div className="container py-8 md:py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          {searchParams.featured === "true"
            ? "Productos Destacados"
            : activeCategory
              ? categories.find((c) => c.slug === activeCategory)?.name || "Productos"
              : "Todos los Productos"}
        </h1>
        <p className="mt-2 text-muted-foreground">
          Encuentra el accesorio perfecto para tu setup.
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 flex flex-wrap gap-2">
        <a
          href="/products"
          className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent ${
            !activeCategory ? "bg-primary text-primary-foreground" : ""
          }`}
        >
          Todos
        </a>
        {categories.map((category) => (
          <a
            key={category.id}
            href={`/products?category=${category.slug}`}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent ${
              activeCategory === category.slug
                ? "bg-primary text-primary-foreground"
                : ""
            }`}
          >
            {category.name}
          </a>
        ))}
      </div>

      {/* Products Grid */}
      <Suspense fallback={<ProductsGridSkeleton />}>
        <ProductsGrid searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

