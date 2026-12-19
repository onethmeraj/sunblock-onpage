import "./globals.css";
import { SITE_URL, SITE_NAME, TITLE, DESCRIPTION } from "../lib/site";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/media/vsl-poster.jpg", width: 1280, height: 720, alt: "Kaushi, founder of Sunblock Property" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/media/vsl-poster.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport = { themeColor: "#0f3d2e" };

export default function RootLayout({ children }) {
  return (
    <html lang="en-AU">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Instrument+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="preload" as="image" href="/media/hero-poster.jpg" />
      </head>
      <body>{children}</body>
    </html>
  );
}
