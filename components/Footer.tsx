import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2 text-white font-extrabold text-lg mb-3">
            <span className="text-2xl">👁️</span>
            Mt. Baker Vision Clinic
          </div>
          <p className="text-sm leading-relaxed text-gray-400">
            Serving Bellingham and Whatcom County with trusted, gentle eye care since 1951.
            Expert Pink Eye Treatment for kids and comprehensive vision care for the whole family.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Explore</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/services" className="hover:text-white transition-colors">
                Services
              </Link>
            </li>
            <li>
              <Link href="/locations" className="hover:text-white transition-colors">
                Locations
              </Link>
            </li>
            <li>
              <Link href="/testimonials" className="hover:text-white transition-colors">
                Testimonials
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Contact</h3>
          <address className="not-italic text-sm space-y-2 text-gray-400">
            <p>720 Birchwood Ave</p>
            <p>Bellingham, WA 98225, USA</p>
            <p>
              <a href="tel:+13607331720" className="text-teal-400 hover:text-teal-300 font-medium">
                (360) 733-1720
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-xs text-gray-500 text-center">
          &copy; {year} Mt. Baker Vision Clinic. All rights reserved.
        </div>
      </div>
    </footer>
  )
}