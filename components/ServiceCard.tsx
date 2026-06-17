import Link from 'next/link'
import { getMetafieldValue } from '@/lib/cosmic'
import type { Service } from '@/types'

export default function ServiceCard({ service }: { service: Service }) {
  const emoji = getMetafieldValue(service.metadata?.icon_emoji) || '🏥'
  const tagline = getMetafieldValue(service.metadata?.tagline)
  const featuredImage = service.metadata?.featured_image

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group block bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
    >
      {featuredImage?.imgix_url ? (
        <div className="h-44 overflow-hidden">
          <img
            src={`${featuredImage.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
            alt={getMetafieldValue(service.metadata?.title) || service.title}
            width={400}
            height={220}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      ) : (
        <div className="h-44 flex items-center justify-center bg-gradient-to-br from-brand-50 to-teal-50 text-5xl">
          {emoji}
        </div>
      )}

      <div className="p-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">{emoji}</span>
          <h3 className="font-bold text-gray-900 group-hover:text-brand-600 transition-colors">
            {getMetafieldValue(service.metadata?.title) || service.title}
          </h3>
        </div>
        {tagline && <p className="text-sm text-gray-600 leading-relaxed">{tagline}</p>}
        <span className="inline-block mt-4 text-sm font-semibold text-brand-600">
          Learn more →
        </span>
      </div>
    </Link>
  )
}