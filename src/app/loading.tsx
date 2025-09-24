export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center gap-3 px-6 text-gray-900">
      <div
        className="h-5 w-5 animate-spin rounded-full border-2 border-gray-300 border-t-gray-900"
        aria-hidden="true"
      />
      <p className="text-base sm:text-lg">Loading…</p>
    </div>
  );
}
