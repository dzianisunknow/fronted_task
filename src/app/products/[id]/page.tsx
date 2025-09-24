import Image from "next/image";
import { Metadata } from "next";
import Link from "next/link";
import { fetchProductById } from "../../../lib/products";

type Props = {
  params: { id: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { product } = await fetchProductById(params.id);

  return {
    title: product?.title ?? "Product",
    description: product?.description ?? "Product details",
    openGraph: {
      title: product?.title ?? "Product",
      description: product?.description ?? "Product details",
    },
  };
}

async function getProductResult(id: string) {
  const result = await fetchProductById(id);
  return result;
}

export default async function ProductPage({
  params,
}: {
  params: { id: string };
}) {
  const { product, error } = await getProductResult(params.id);
  const hasError = !!error || !product;

  return (
    <>
      <header className="px-6 pt-10">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">{product?.title || "Product"}</h1>
        </div>
      </header>
      <main className="px-6 py-8">
        <div className="mx-auto max-w-6xl mb-6">
          <Link
            href="/"
            className="inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-300"
          >
            ← Back to products
          </Link>
        </div>
        {hasError ? (
          <section className="mx-auto max-w-6xl text-center text-gray-700">
            <p className="text-sm sm:text-base">{error ?? "We couldn’t load this product right now. Please try again shortly."}</p>
            <Link
              href="/"
              className="mt-4 inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium text-white bg-black hover:bg-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
            >
              Try again
            </Link>
          </section>
        ) : (
        <article className="mx-auto max-w-6xl grid gap-10 md:grid-cols-2">
          <figure className="overflow-hidden rounded-lg border border-gray-200 bg-white">
            <Image
              src={product.image}
              alt={product!.title}
              width={1200}
              height={1200}
              className="h-full w-full object-contain p-8 md:p-10 bg-white"
              priority
            />
          </figure>
          <section className="flex flex-col gap-5">
            <header className="sr-only">
              <h2>Details</h2>
            </header>

            <div>
              <p className="text-3xl font-semibold text-gray-900">{product!.price}</p>
              <p className="mt-1 text-xs text-gray-500">Tax included. Shipping calculated at checkout.</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                className="inline-flex justify-center rounded-md bg-black px-5 py-3 text-sm font-medium text-white hover:bg-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
              >
                Add to cart
              </button>
              <button
                type="button"
                className="inline-flex justify-center rounded-md border border-gray-300 bg-white px-5 py-3 text-sm font-medium text-gray-900 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-300"
              >
                Buy now
              </button>
            </div>

            <section>
              <h2 className="text-sm font-medium text-gray-900">Description</h2>
              <p className="mt-2 text-sm leading-6 text-gray-700">{product!.description}</p>
            </section>

            <ul className="mt-2 text-sm text-gray-600">
              <li>• Free returns within 30 days</li>
              <li>• Secure checkout</li>
              <li>• Fast shipping</li>
            </ul>
          </section>
        </article>
        )}
      </main>
    </>
  );
}
