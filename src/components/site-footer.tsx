import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-brand-700 bg-brand-700 text-white">
      <div className="mx-auto flex max-w-content flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between md:px-8 lg:px-12">
        <Link href="/" className="text-lg font-bold" aria-label="PizzAnomaly home">PizzAnomaly</Link>
        <nav aria-label="Navigasi footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link href="/" className="min-h-11 py-3 hover:underline">Home</Link>
          <Link href="/menu" className="min-h-11 py-3 hover:underline">Menu</Link>
          <Link href="/#contact" className="min-h-11 py-3 hover:underline">Contact</Link>
        </nav>
        <p className="text-sm text-white/80">© PizzAnomaly</p>
      </div>
    </footer>
  );
}
