// app/locations/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getLocation, getMetafieldValue } from '@/lib/cosmic'

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const location = await getLocation(slug)

  if (!location) {
    notFound()
  }

  const address = getMetafieldValue(location.metadata?.address)
  const phone = getMetafieldValue(location.metadata?.phone)
  const hours = getMetafieldValue(location.metadata?.hours)
  const mapUrl = getMetafieldValue(location.metadata?.map_url)
  const image = location.metadata?.location_image

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Link href="/locations" className="text-brand-600 font-medium hover:text-brand-700 text-sm">
        ← Back to Locations
      </Link>

      <h1 className="mt-6 text-3xl sm:text-4xl font-extrabold text-gray-900 flex items-center gap-3">
        <span>📍</span>
        {getMetafieldValue(location.metadata?.title) || location.title}
      </h1>

      {image?.imgix_url && (
        <img
          src={`${image.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
          alt={getMetafieldValue(location.metadata?.title) || location.title}
          width={800}
          height={400}
          className="mt-8 rounded-2xl shadow-lg w-full object-cover"
        />
      )}

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
        {address && (
          <div>
            <h2 className="font-semibold text-gray-900">Address</h2>
            <p className="mt-2 text-gray-700 whitespace-pre-line">{address}</p>
          </div>
        )}
        {hours && (
          <div>
            <h2 className="font-semibold text-gray-900">Hours</h2>
            <p className="mt-2 text-gray-700 whitespace-pre-line">{hours}</p>
          </div>
        )}
      </div>

      <div className="mt-10 flex flex-col sm:flex-row gap-4">
        {phone && (
          <a
            href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
            className="inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            📞 Call {phone}
          </a>
        )}
        {mapUrl && (
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-brand-700 font-semibold px-6 py-3 rounded-xl border border-brand-200 transition-colors"
          >
            🗺️ View on Map
          </a>
        )}
      </div>
    </article>
  )
}