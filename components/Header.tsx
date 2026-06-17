import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-extrabold text-brand-700 text-lg">
            <span className="text-2xl">👁️</span>
            <span className="hidden sm:inline">Mt. Baker Vision Clinic</span>
            <span className="sm:hidden">Mt. Baker Vision</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
            <Link href="/services" className="hover:text-brand-600 transition-colors">
              Services
            </Link>
            <Link href="/locations" className="hover:text-brand-600 transition-colors">
              Locations
            </Link>
            <Link href="/testimonials" className="hover:text-brand-600 transition-colors">
              Testimonials
            </Link>
          </nav>

          <a
            href="tel:+13607331720"
            className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            <span>📞</span>
            <span className="hidden sm:inline">(360) 733-1720</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </div>
    </header>
  )
}