import type { Metadata, Viewport } from 'next';
import { Bodoni_Moda, Manrope } from 'next/font/google';
import './globals.css';

// Both faces are loaded as variable fonts: one file per style covers the whole
// weight range, instead of a static file per weight. That takes the page from
// 17 font downloads to 3 without changing a single rendered weight.
const display = Bodoni_Moda({
  subsets: ['latin', 'latin-ext'],
  weight: 'variable',
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
  // Bodoni Moda has no metric-override data in next/font, which prints a build
  // warning on every compile; a serif fallback silences it cleanly.
  fallback: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
  adjustFontFallback: false,
});

const body = Manrope({
  subsets: ['latin', 'latin-ext'],
  weight: 'variable',
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://koz.istanbul'),
  title: 'KÖZ İstanbul | Karaköy Steakhouse',
  description:
    'Karaköy, İstanbul’da canlı közde hazırlanan dinlendirilmiş Anadolu etleri ve Wagyu. KÖZ Istanbul Chophouse’ta masanızı ayırtın.',
  alternates: { canonical: '/' },
  keywords: [
    'steakhouse Istanbul',
    'dry-aged steak',
    'Karaköy restaurant',
    'ocakbaşı',
    'Wagyu Istanbul',
    'fine dining Bosphorus',
  ],
  openGraph: {
    title: 'KÖZ İstanbul | Karaköy Steakhouse',
    description:
      'Karaköy’de canlı közde hazırlanan dinlendirilmiş etler ve Wagyu. Masanızı ayırtın.',
    type: 'website',
    locale: 'tr_TR',
    siteName: 'KÖZ Istanbul Chophouse',
    url: 'https://koz.istanbul',
    images: [{ url: '/assets/smoke-frames/frame-0001.webp', width: 1280, height: 720, alt: 'KÖZ Istanbul Chophouse, Karaköy' }],
  },
  twitter: { card: 'summary_large_image', title: 'KÖZ İstanbul | Karaköy Steakhouse', description: 'Karaköy’de canlı közde hazırlanan dinlendirilmiş etler ve Wagyu.', images: ['/assets/smoke-frames/frame-0001.webp'] },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B0908',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const localBusiness = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: 'KÖZ Istanbul Chophouse',
    url: 'https://koz.istanbul',
    image: 'https://koz.istanbul/assets/smoke-frames/frame-0001.webp',
    telephone: '+90 212 244 00 00',
    email: 'rezervasyon@koz.istanbul',
    servesCuisine: ['Steakhouse', 'Türk Mutfağı'],
    priceRange: '₺₺₺',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Kemankeş Cad. No 41, Kemankeş Karamustafa Paşa Mah.',
      addressLocality: 'Beyoğlu',
      addressRegion: 'İstanbul',
      addressCountry: 'TR',
    },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '18:00', closes: '00:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Friday', 'Saturday'], opens: '17:30', closes: '01:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '17:30', closes: '23:30' },
    ],
  };

  return (
    <html lang="tr" className={`${display.variable} ${body.variable}`}>
      {/* Browser extensions (ColorZilla, Grammarly and friends) tag <body> with
          their own attributes before React hydrates, which reads as a server/client
          mismatch in dev. Suppression here covers this element's own attributes
          only — it does not extend into the tree, so real hydration bugs in
          components still surface. */}
      <body className="overflow-x-hidden antialiased" suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
        {children}
      </body>
    </html>
  );
}
