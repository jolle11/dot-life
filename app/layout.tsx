import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import Script from "next/script";
import { initScript } from "@/lib/initScript";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Jordi Ollé Ballesté" }],
  keywords: [
    "life in weeks",
    "life calendar",
    "vida en semanas",
    "visualizar vida",
    "dot life",
    "life expectancy",
    "esperanza de vida",
    "life grid",
    "milestones",
  ],
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description:
      "Cada punto es una semana, un mes o un año de tu vida. Descubre cuánto has vivido y cuánto te queda.",
    url: SITE_URL,
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description:
      "Cada punto es una semana, un mes o un año de tu vida. Descubre cuánto has vivido y cuánto te queda.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#18181b" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "Visualiza cuánto tiempo has vivido y cuánto te queda en una cuadrícula de puntos interactiva.",
    applicationCategory: "LifestyleApplication",
    operatingSystem: "Any",
    inLanguage: "es",
    image: `${SITE_URL}/opengraph-image`,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
    author: {
      "@type": "Person",
      name: "Jordi Ollé Ballesté",
    },
  };

  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static string, must run before first paint */}
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
        <script
          defer
          src="https://umamis.up.railway.app/script.js"
          data-website-id="cfa6c1cf-c615-48b1-8f66-eba306c63a7d"
        />
      </head>
      <body className={`${figtree.variable} font-sans antialiased`}>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        {children}
        <Script
          defer
          src="https://assets.onedollarstats.com/stonks.js"
          strategy="afterInteractive"
        />
        <noscript>
          <div
            style={{
              padding: "2rem",
              maxWidth: "600px",
              margin: "0 auto",
              fontFamily: "system-ui, sans-serif",
            }}
          >
            <h1>dot life</h1>
            <p>
              Visualiza tu vida en puntos. Cada punto es una semana, un mes o un
              año de tu vida. Descubre cuánto has vivido y cuánto te queda.
            </p>
            <p>
              Visualize your life in dots. Each dot is a week, a month, or a
              year. Discover how much you have lived and how much is left.
            </p>
            <p>Esta aplicación requiere JavaScript para funcionar.</p>
          </div>
        </noscript>
      </body>
    </html>
  );
}
