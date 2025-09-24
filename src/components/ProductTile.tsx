import Image from "next/image";
import Link from "next/link";
import { Product } from "../types";

interface ProductTileProps {
  product: Product;
}

export default function ProductTile({ product }: ProductTileProps) {
  return (
    <article className="h-full">
      <Link href={`/products/${product.id}`} aria-label={product.title} className="block h-full rounded-lg border border-gray-200 bg-white p-3 transition hover:shadow-sm">
        <figure className="overflow-hidden rounded-md bg-gray-100 aspect-[4/3]">
          <Image
            src={product.image}
            alt={product.title}
            width={600}
            height={450}
            className="h-full w-full object-cover"
          />
        </figure>
        <div className="mt-3 flex flex-col justify-between gap-1">
          <h3 className="text-sm font-medium text-gray-900 line-clamp-2 min-h-[2.75rem]">{product.title}</h3>
          <p className="text-base font-semibold text-gray-900">{product!.price}</p>
        </div>
      </Link>
    </article>
  );
}


