// app/services/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getService, getMetafieldValue } from '@/lib/cosmic'

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = await getService(slug)

  if (!service) {
    notFound()
  }

  const emoji = getMetafieldValue(service.metadata?.icon_emoji) || '🏥'
  const tagline = getMetafieldValue(service.metadata?.tagline)
  const description = getMetafieldValue(service.metadata?.description)
  const phone = getMetafieldValue(service.metadata?.phone)
  const learnMoreUrl = getMetafieldValue(service.metadata?.learn_more_url)
  const featuredImage = service.metadata?.featured_image

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Link href="/services" className="text-brand-600 font-medium hover:text-brand-700 text-sm">
        ← Back to Services
      </Link>

      <div className="mt-6 flex items-center gap-3">
        <span className="text-5xl">{emoji}</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
          {getMetafieldValue(service.metadata?.title) || service.title}
        </h1>
      </div>

      {tagline && <p className="mt-3 text-lg text-gray-600">{tagline}</p>}

      {featuredImage?.imgix_url && (
        <img
          src={`${featuredImage.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
          alt={getMetafieldValue(service.metadata?.title) || service.title}
          width={800}
          height={400}
          className="mt-8 rounded-2xl shadow-lg w-full object-cover"
        />
      )}

      {description && (
        <div className="mt-8 prose max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
          {description}
        </div>
      )}

      <div className="mt-10 flex flex-col sm:flex-row gap-4">
        {phone && (
          <a
            href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
            className="inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            📞 Call {phone}
          </a>
        )}
        {learnMoreUrl && (
          <a
            href={learnMoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-brand-700 font-semibold px-6 py-3 rounded-xl border border-brand-200 transition-colors"
          >
            Learn More →
          </a>
        )}
      </div>
    </article>
  )
}