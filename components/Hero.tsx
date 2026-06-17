export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block bg-teal-100 text-teal-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
            Trusted Pediatric Eye Care Since 1951
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
            When your child wakes up with{' '}
            <span className="text-brand-600">red, irritated eyes</span>
          </h1>
          <p className="mt-5 text-lg text-gray-600 leading-relaxed">
            You need fast, trusted medical relief. Mt. Baker Vision Clinic offers gentle, expert{' '}
            <strong>Pink Eye Treatment for kids</strong> to restore their health quickly. Our friendly
            pediatric optometry team is here to help.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="tel:+13607331720"
              className="inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-lg"
            >
              📞 Call (360) 733-1720
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-brand-700 font-semibold px-6 py-3 rounded-xl border border-brand-200 transition-colors text-lg"
            >
              Explore Services
            </a>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            📍 720 Birchwood Ave, Bellingham, WA 98225
          </p>
        </div>

        <div className="relative">
          <img
            src="https://imgix.cosmicjs.com/201e2750-6a24-11f1-8dfe-457508ece1b8-autopilot-Pediatric-eye-care-1-jpg-1781683881535.jpeg?w=1200&h=1000&fit=crop&auto=format,compress"
            alt="Pediatric eye care at Mt. Baker Vision Clinic"
            width={600}
            height={500}
            className="rounded-3xl shadow-2xl object-cover w-full h-auto"
          />
        </div>
      </div>
    </section>
  )
}