import ProductTile from "../components/ProductTile";
import { fetchAllProducts } from "../lib/products";
import Link from "next/link";

export default async function Home() {
  const { products, error } = await fetchAllProducts();

  return (
    <>
      <header className="px-6 pt-10 bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-gray-900">Your Store</h1>
          <p className="mt-2 text-sm text-gray-600">Modern essentials for everyday life</p>
        </div>
      </header>
      <main className="px-6 py-8">
        <div className="mx-auto max-w-5xl">
          {error ? (
            <section aria-live="polite" className="mt-10 text-center text-gray-700">
              <p className="text-sm sm:text-base">{error}</p>
              <Link
                href="/"
                className="mt-4 inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium text-white bg-black hover:bg-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 transition"
              >
                Try again
              </Link>
            </section>
          ) : (
            <section aria-labelledby="products-heading" className="mt-6">
              <h2 id="products-heading" className="text-lg font-medium text-gray-900">Products</h2>
              <ul className="mt-4 grid gap-6 [grid-template-columns:repeat(auto-fill,minmax(240px,1fr))]">
                {products.map((product) => (
                  <li key={product.id} className="h-full">
                    <ProductTile product={product} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>
    </>
  );
}
