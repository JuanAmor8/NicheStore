import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, Minus, Plus, ShoppingBag, Check } from "lucide-react";
import { db } from "@/lib/db";
import { formatPrice } from "@/lib/utils";
import { parseProductImages } from "@/lib/helpers";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

// Forzar renderizado dinámico - esta página necesita datos de la BD
export const dynamic = "force-dynamic";

interface ProductPageProps {
  params: {
    slug: string;
  };
}

async function getProduct(slug: string) {
  return db.product.findUnique({
    where: { slug, active: true },
    include: { category: true },
  });
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const product = await getProduct(params.slug);

  if (!product) {
    return {
      title: "Producto no encontrado",
    };
  }

  const images = parseProductImages(product.images);

  return {
    title: product.name,
    description: product.description.slice(0, 160),
    openGraph: {
      title: product.name,
      description: product.description.slice(0, 160),
      images: images[0] ? [images[0]] : [],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProduct(params.slug);

  if (!product) {
    notFound();
  }

  const images = parseProductImages(product.images);

  const hasDiscount =
    product.comparePrice && Number(product.comparePrice) > Number(product.price);
  const discountPercentage = hasDiscount
    ? Math.round(
        (1 - Number(product.price) / Number(product.comparePrice)) * 100
      )
    : 0;

  const features = [
    "Garantía de 12 meses",
    "Envío gratuito en pedidos mayores a $999",
    "Devolución gratuita por 30 días",
  ];

  return (
    <div className="container py-8 md:py-12">
      {/* Breadcrumb */}
      <nav className="mb-8">
        <Link
          href="/products"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="mr-1 h-4 w-4" />
          Volver a productos
        </Link>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Images */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted">
            {images[0] && (
              <Image
                src={images[0]}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            )}
            {hasDiscount && (
              <Badge
                variant="destructive"
                className="absolute left-4 top-4 text-sm"
              >
                -{discountPercentage}%
              </Badge>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2">
              {images.map((image, index) => (
                <button
                  key={index}
                  className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border-2 border-transparent ring-offset-background transition-all hover:border-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                >
                  <Image
                    src={image}
                    alt={`${product.name} - Imagen ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div>
            <Link
              href={`/products?category=${product.category.slug}`}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              {product.category.name}
            </Link>
            <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
              {product.name}
            </h1>

            {/* Price */}
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-3xl font-bold">
                {formatPrice(Number(product.price))}
              </span>
              {hasDiscount && (
                <span className="text-xl text-muted-foreground line-through">
                  {formatPrice(Number(product.comparePrice))}
                </span>
              )}
            </div>

            {/* Stock Status */}
            <div className="mt-4">
              {product.stock > 0 ? (
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  <Check className="mr-1 h-3 w-3" />
                  En stock ({product.stock} disponibles)
                </Badge>
              ) : (
                <Badge variant="secondary">Agotado</Badge>
              )}
            </div>
          </div>

          <Separator className="my-6" />

          {/* Description */}
          <div>
            <h2 className="font-semibold">Descripción</h2>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          <Separator className="my-6" />

          {/* Add to Cart */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center rounded-lg border">
                <Button variant="ghost" size="icon" className="rounded-r-none">
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center font-medium">1</span>
                <Button variant="ghost" size="icon" className="rounded-l-none">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <Button
                size="lg"
                className="flex-1"
                disabled={product.stock === 0}
              >
                <ShoppingBag className="mr-2 h-5 w-5" />
                {product.stock > 0 ? "Agregar al carrito" : "Sin stock"}
              </Button>
            </div>
          </div>

          <Separator className="my-6" />

          {/* Features */}
          <ul className="space-y-3">
            {features.map((feature) => (
              <li key={feature} className="flex items-center text-sm">
                <Check className="mr-3 h-4 w-4 text-green-600" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
