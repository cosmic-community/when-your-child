import Link from 'next/link'
import Hero from '@/components/Hero'
import ServiceCard from '@/components/ServiceCard'
import LocationCard from '@/components/LocationCard'
import TestimonialCard from '@/components/TestimonialCard'
import { getServices, getLocations, getTestimonials } from '@/lib/cosmic'

export default async function HomePage() {
  const [services, locations, testimonials] = await Promise.all([
    getServices(),
    getLocations(),
    getTestimonials(),
  ])

  return (
    <>
      <Hero />

      {/* Services */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900">Our Eye Care Services</h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            From urgent pink eye relief to comprehensive exams, we care for every member of your family.
          </p>
        </div>

        {services.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 6).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">Services coming soon.</p>
        )}

        {services.length > 6 && (
          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-block bg-brand-600 hover:bg-brand-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              View All Services
            </Link>
          </div>
        )}
      </section>

      {/* Locations */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">Our Locations</h2>
            <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
              Conveniently located to serve Bellingham and all of Whatcom County.
            </p>
          </div>

          {locations.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {locations.map((location) => (
                <LocationCard key={location.id} location={location} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">Location information coming soon.</p>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900">What Our Patients Say</h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Families across Whatcom County trust us with their eye care.
          </p>
        </div>

        {testimonials.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">Testimonials coming soon.</p>
        )}

        {testimonials.length > 3 && (
          <div className="text-center mt-10">
            <Link
              href="/testimonials"
              className="inline-block text-brand-600 font-semibold hover:text-brand-700"
            >
              Read More Testimonials →
            </Link>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="bg-brand-600">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center text-white">
          <h2 className="text-3xl font-extrabold">Need fast Pink Eye Treatment for your child?</h2>
          <p className="mt-4 text-brand-100 text-lg">
            Don't wait. Call our friendly pediatric optometry team for immediate, gentle care.
          </p>
          <a
            href="tel:+13607331720"
            className="inline-flex items-center gap-2 mt-8 bg-white text-brand-700 font-bold px-8 py-4 rounded-xl text-lg hover:bg-brand-50 transition-colors"
          >
            📞 Call (360) 733-1720
          </a>
        </div>
      </section>
    </>
  )
}