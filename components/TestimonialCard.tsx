import StarRating from '@/components/StarRating'
import { getMetafieldValue } from '@/lib/cosmic'
import type { Testimonial } from '@/types'

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const quote = getMetafieldValue(testimonial.metadata?.quote)
  const patientName = getMetafieldValue(testimonial.metadata?.patient_name)
  const ratingRaw = testimonial.metadata?.rating
  const rating = typeof ratingRaw === 'number' ? ratingRaw : Number(ratingRaw) || 0

  return (
    <figure className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm h-full flex flex-col">
      <StarRating rating={rating} />
      <blockquote className="mt-4 text-gray-700 leading-relaxed flex-1">
        {quote ? `"${quote}"` : ''}
      </blockquote>
      {patientName && (
        <figcaption className="mt-4 font-semibold text-gray-900">— {patientName}</figcaption>
      )}
    </figure>
  )
}