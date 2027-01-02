import "./globals.css";

/* Self-hosted fonts (same family names: "Fraunces" and "DM Sans"), so every
   existing fontFamily style keeps working — but there is no request to
   Google Fonts blocking the first paint anymore. */
import "@fontsource/fraunces/300.css";
import "@fontsource/fraunces/400.css";
import "@fontsource/fraunces/600.css";
import "@fontsource/fraunces/700.css";
import "@fontsource/fraunces/400-italic.css";
import "@fontsource/fraunces/600-italic.css";
import "@fontsource/dm-sans/300.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import EnquiryPopup from "@/components/EnquiryPopup";
import Analytics from "@/components/Analytics";
import ConsentBanner from "@/components/ConsentBanner";
import ImageGuard from "@/components/ImageGuard";

export const metadata = {
  metadataBase: new URL("https://www.raahexperiences.in"),
  title: {
    default: "Jaipur City Tour | Heritage Walks by Raah Experiences",
    template: "%s | Raah Experiences",
  },
  description:
    "Boutique Jaipur city tours with an English & Spanish-speaking local guide. Sunrise heritage walks, food trails & hidden stories of the Pink City.",
  icons: {
    // favicon.ico (16/32/48) for legacy browsers; 512px PNG for Google and modern browsers
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Jaipur City Tour | Heritage Walks by Raah Experiences",
    description:
      "Boutique Jaipur city tours with an English & Spanish-speaking local guide. Sunrise heritage walks, food trails & hidden stories of the Pink City.",
    url: "https://www.raahexperiences.in",
    siteName: "Raah Experiences",
    type: "website",
    images: ["https://www.raahexperiences.in/images/6591dcb7cdb1baca2de7cbf18d11b820.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jaipur City Tour | Heritage Walks by Raah Experiences",
    description:
      "Boutique Jaipur city tours with an English & Spanish-speaking local guide.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="0xOYCIdIz9rmJGreskRMlRuZrrxMIkkbt7RYOEkoSls" />
        <meta name="google-site-verification" content="F3sL2RNX5ujSWhtDRCKgIqR5ueBIuE8AOOeDWv1_v1E" />
        <meta name="msvalidate.01" content="0CCB0A1597111DBD4D9520285B11FE6E" />
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "TravelAgency",
              "@id": "https://www.raahexperiences.in/#organization",
              name: "Raah Experiences",
              alternateName: ["Raah India Experiences", "Raah"],
              url: "https://www.raahexperiences.in",
              description:
                "Boutique curated walking tours & cultural experiences in Jaipur, led by an English & Spanish-speaking, government-certified local guide.",
                            image: "https://www.raahexperiences.in/images/6591dcb7cdb1baca2de7cbf18d11b820.jpg",
                            logo: "https://www.raahexperiences.in/rahhLogo.png",
              telephone: "+91-9929992539",
              email: "contact@raahexperiences.in",
              priceRange: "₹₹",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Jaipur",
                addressRegion: "Rajasthan",
                addressCountry: "IN",
              },
              areaServed: {
                "@type": "City",
                name: "Jaipur",
              },
              knowsLanguage: ["en", "es"],
              founder: { "@id": "https://www.raahexperiences.in/about#shobhit-sankhla" },
              sameAs: [
                "https://www.instagram.com/raah.experiences",
                "https://www.facebook.com/profile.php?id=61586556497302",
              ],
            }),
          }}
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <EnquiryPopup />
        <ConsentBanner />
        <ImageGuard />
        <Analytics />
      </body>
    </html>
  );
}