import type { Metadata } from 'next'
import LocationCard from '@/components/LocationCard'
import { getLocations } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Locations | Mt. Baker Vision Clinic',
  description: 'Find a Mt. Baker Vision Clinic near you in Bellingham and Whatcom County.',
}

export default async function LocationsPage() {
  const locations = await getLocations()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900">Our Locations</h1>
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
        <p className="text-center text-gray-500">No locations available yet.</p>
      )}
    </div>
  )
}