import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-surface px-5 py-24 text-center">
      <p className="text-7xl font-bold text-green-ink">404</p>
      <h1 className="mt-3 text-3xl">Page not found</h1>
      <p className="mt-3 max-w-md text-lg text-muted">The page you are looking for does not exist or has been moved.</p>
      <Link href="/" className="mt-8 rounded-md bg-green-ink px-6 py-3.5 font-bold text-white hover:bg-green-hover">
        Go to WPS Services
      </Link>
    </main>
  );
}
