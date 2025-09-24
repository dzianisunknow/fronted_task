import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-3 px-6 text-center text-gray-900">
      <h1 className="block text-7xl sm:text-9xl font-extrabold tracking-tight">404</h1>
      <h2 className="text-2xl sm:text-3xl font-semibold">Page not found</h2>
      <p className="text-sm sm:text-base text-gray-600">This page doesn’t exist or may have moved</p>
      <Link
        href="/"
        className="mt-2 inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium text-white bg-black hover:bg-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 transition"
      >
        Go home
      </Link>
    </div>
  );
}
