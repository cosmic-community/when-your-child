import Link from 'next/link'
import { getMetafieldValue } from '@/lib/cosmic'
import type { Location } from '@/types'

export default function LocationCard({ location }: { location: Location }) {
  const address = getMetafieldValue(location.metadata?.address)
  const phone = getMetafieldValue(location.metadata?.phone)
  const image = location.metadata?.location_image

  return (
    <Link
      href={`/locations/${location.slug}`}
      className="group block bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
    >
      {image?.imgix_url && (
        <div className="h-48 overflow-hidden">
          <img
            src={`${image.imgix_url}?w=800&h=480&fit=crop&auto=format,compress`}
            alt={getMetafieldValue(location.metadata?.title) || location.title}
            width={400}
            height={240}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <div className="p-6">
        <h3 className="font-bold text-gray-900 group-hover:text-brand-600 transition-colors flex items-center gap-2">
          <span>📍</span>
          {getMetafieldValue(location.metadata?.title) || location.title}
        </h3>
        {address && <p className="text-sm text-gray-600 mt-2 whitespace-pre-line">{address}</p>}
        {phone && (
          <p className="text-sm font-medium text-teal-600 mt-2">{phone}</p>
        )}
      </div>
    </Link>
  )
}