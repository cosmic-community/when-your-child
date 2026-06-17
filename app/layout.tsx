import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import UrgentBar from '@/components/UrgentBar'
import CosmicBadge from '@/components/CosmicBadge'

export const metadata: Metadata = {
  title: 'Mt. Baker Vision Clinic | Pediatric Eye Care in Bellingham',
  description:
    'When your child wakes up with red, irritated, or crusty eyes, you need fast, trusted medical relief. Mt. Baker Vision Clinic offers gentle, expert Pink Eye Treatment for kids in Bellingham, WA.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>👁️</text></svg>"
        />
        {/* Console capture script for dashboard debugging */}
        <script src="/dashboard-console-capture.js" />
              <script defer src="https://insights.cosmicinsights.dev/script.js" data-project="6a32565dcb5ebdc34732f8e0"></script>
      </head>
      <body>
        <UrgentBar />
        <Header />
        <main>{children}</main>
        <Footer />
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}