import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { parseProductImages } from "@/lib/helpers";
import { Badge } from "@/components/ui/badge";
import type { ProductWithCategory } from "@/types";

interface ProductCardProps {
  product: ProductWithCategory;
}

export function ProductCard({ product }: ProductCardProps) {
  const hasDiscount = product.comparePrice && Number(product.comparePrice) > Number(product.price);
  const discountPercentage = hasDiscount
    ? Math.round((1 - Number(product.price) / Number(product.comparePrice)) * 100)
    : 0;

  const images = parseProductImages(product.images);

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block overflow-hidden rounded-lg border bg-card transition-all hover:shadow-lg"
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        {images[0] && (
          <Image
            src={images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
          />
        )}
        
        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {product.featured && (
            <Badge className="bg-primary">Destacado</Badge>
          )}
          {hasDiscount && (
            <Badge variant="destructive">-{discountPercentage}%</Badge>
          )}
          {product.stock === 0 && (
            <Badge variant="secondary">Agotado</Badge>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-muted-foreground">
          {product.category.name}
        </p>
        <h3 className="mt-1 font-medium leading-tight group-hover:text-primary">
          {product.name}
        </h3>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-semibold">
            {formatPrice(Number(product.price))}
          </span>
          {hasDiscount && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(Number(product.comparePrice))}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
