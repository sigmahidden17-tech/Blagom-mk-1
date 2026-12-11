import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Chip";
import { AddToCartIconButton } from "@/features/cart/components/AddToCartButton";
import { formatPrice } from "@/lib/money";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/cn";
import type { ProductCardData } from "../schema";

export function Price({ product, className }: { product: Pick<ProductCardData, "price" | "priceFrom">; className?: string }) {
  return (
    <span className={cn("text-price text-text-accent", className)}>
      {product.priceFrom && "від "}
      {formatPrice(product.price)}
    </span>
  );
}

/** Картка товару з Figma (7:24): фото 3:4, бейдж, назва, склад, ціна, «+». */
export function ProductCard({
  product,
  sizes = "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 70vw",
  priority,
  className,
}: {
  product: ProductCardData;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const href = routes.product(product.id);
  return (
    <article className={cn("group relative flex flex-col gap-4", className)}>
      <div className="relative aspect-[3/4] overflow-hidden rounded-[20px] bg-bg-cream">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {product.badge && (
          <Badge tone={product.badgeTone} className="absolute top-4 left-4">
            {product.badge}
          </Badge>
        )}
      </div>
      <div className="flex items-start gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h3 className="text-h4">
            <Link href={href} className="after:absolute after:inset-0 hover:text-text-accent">
              {product.name}
            </Link>
          </h3>
          {product.short && <p className="text-body-sm text-text-secondary">{product.short}</p>}
          <Price product={product} className="mt-1" />
        </div>
        <AddToCartIconButton productId={product.id} productName={product.name} />
      </div>
    </article>
  );
}
