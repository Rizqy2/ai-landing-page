export function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'ai-landing-page',
    description: 'Landing page for AI startup with pricing and waitlist',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com',
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
