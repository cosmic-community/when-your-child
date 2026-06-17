# Mt. Baker Vision Clinic

![App Preview](https://imgix.cosmicjs.com/238f8050-6a24-11f1-8dfe-457508ece1b8-autopilot-choosing-eyeglasses-jpg-1781683887311.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, responsive website for **Mt. Baker Vision Clinic**, a trusted pediatric optometry practice serving Bellingham and Whatcom County since 1951. When your child wakes up with red, irritated, or crusty eyes, this site connects families with fast, gentle, expert Pink Eye Treatment and comprehensive eye care.

Built with [Next.js 16](https://nextjs.org) and powered by [Cosmic](https://www.cosmicjs.com), the application dynamically renders services, clinic locations, and patient testimonials from your existing Cosmic content models.

## Features

- 🏥 **Services Showcase** — Browse comprehensive eye care services with emoji icons, featured images, and direct "Learn More" links
- 📍 **Locations Directory** — View clinic locations with addresses, phone numbers, hours, and embedded maps
- 💬 **Patient Testimonials** — Display real patient reviews with star ratings
- 📞 **Prominent Call-to-Action** — Urgent contact bar with click-to-call phone number for immediate pediatric relief
- 🎨 **Modern Responsive Design** — Clean, professional medical aesthetic that works beautifully on all devices
- ⚡ **Server-Rendered & SEO-Optimized** — Fast page loads with proper metadata
- ♿ **Accessible** — Semantic HTML and ARIA-friendly markup

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a32565ecb5ebdc34732f8e2&clone_repository=6a325776cb5ebdc34732f91a)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: When your child wakes up with red, irritated, or crusty eyes, you need fast, trusted medical relief. Mt. Baker Vision Clinic offers gentle, expert Pink Eye Treatment for kids to restore their health quickly. Our friendly pediatric optometry team is located at 720 Birchwood Ave, Bellingham, WA 98225, USA. Call us immediately at (360) 733-1720.
>
> IMPORTANT: The user provided reference URLs (https://mtbakervision.com/). External web content from these URLs is included in this message. Use the actual titles, descriptions, and content found on those pages as the basis for demo objects. Do NOT generate generic placeholder content when real content is available from the crawled pages."

### Code Generation Prompt

> Build a Next.js application for a website called "When your child". The content is managed in Cosmic CMS with the following object types: services, locations, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type. When your child wakes up with red, irritated, or crusty eyes, you need fast, trusted medical relief. Mt. Baker Vision Clinic offers gentle, expert Pink Eye Treatment for kids to restore their health quickly. Our friendly pediatric optometry team is located at 720 Birchwood Ave, Bellingham, WA 98225, USA. Call us immediately at (360) 733-1720.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **[Next.js 16](https://nextjs.org)** — React framework with App Router
- **[React 19](https://react.dev)** — UI library
- **[TypeScript](https://www.typescriptlang.org)** — Type safety
- **[Tailwind CSS](https://tailwindcss.com)** — Utility-first styling
- **[Cosmic](https://www.cosmicjs.com/docs)** — Headless CMS

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with a bucket containing `services`, `locations`, and `testimonials` object types

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Create a `.env.local` file with your Cosmic credentials:

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all services
const { objects: services } = await cosmic.objects
  .find({ type: 'services' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single location
const { object: location } = await cosmic.objects
  .findOne({ type: 'locations', slug: 'bellingham' })
  .depth(1)
```

## Cosmic CMS Integration

This application leverages your existing Cosmic content models:

- **Services** — `title`, `tagline`, `description`, `icon_emoji`, `featured_image`, `phone`, `learn_more_url`
- **Locations** — `title`, `address`, `phone`, `hours`, `location_image`, `map_url`
- **Testimonials** — `title`, `quote`, `patient_name`, `rating`

Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository in [Vercel](https://vercel.com)
3. Add your environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`)
4. Deploy

### Netlify

1. Push to GitHub
2. Import in [Netlify](https://netlify.com)
3. Set build command to `bun run build` and add environment variables
4. Deploy

<!-- README_END -->