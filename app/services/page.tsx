import type { Metadata } from 'next'
import ServiceCard from '@/components/ServiceCard'
import { getServices } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Services | Mt. Baker Vision Clinic',
  description: 'Explore our comprehensive eye care services for the whole family.',
}

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900">Our Services</h1>
        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
          From urgent pink eye relief to comprehensive exams, gentle expert care for every member of your family.
        </p>
      </div>

      {services.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">No services available yet.</p>
      )}
    </div>
  )
}