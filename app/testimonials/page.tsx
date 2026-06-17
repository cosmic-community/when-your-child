import type { Metadata } from 'next'
import TestimonialCard from '@/components/TestimonialCard'
import { getTestimonials } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Testimonials | Mt. Baker Vision Clinic',
  description: 'Read what families across Whatcom County say about their experience with us.',
}

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900">What Our Patients Say</h1>
        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
          Families across Whatcom County trust Mt. Baker Vision Clinic with their eye care.
        </p>
      </div>

      {testimonials.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">No testimonials available yet.</p>
      )}
    </div>
  )
}