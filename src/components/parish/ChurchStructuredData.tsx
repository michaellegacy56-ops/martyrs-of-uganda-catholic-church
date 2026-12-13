
const siteUrl =
  'https://martyrs-of-uganda-catholic-church.vercel.app'

export function ChurchStructuredData() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Church',
    name: "Martyrs' of Uganda Catholic Church",
    url: siteUrl,
    description:
      'A Catholic community of worship, prayer, fellowship and service in Mamprobi, Accra, Ghana.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Mamprobi',
      addressRegion: 'Greater Accra',
      addressCountry: 'GH',
    },
    sameAs: [],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
      }}
    />
  )
}

