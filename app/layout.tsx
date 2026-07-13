import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RadioPlayer from "@/components/RadioPlayer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://urkimfm.vercel.app"),
  title: {
    default: "U.R. Kim Web Radio | La voix de l'université",
    template: "%s | U.R. Kim Web Radio",
  },
  description:
    "La web radio officielle de l'Université Révérend Kim — émissions d'information, podcasts, culture, science et actualités universitaires, disponibles 24h/24.",
  keywords: [
    "web radio", "U.R. Kim", "Université Révérend Kim", "radio universitaire",
    "podcast université", "campus radio", "radio étudiante", "information campus",
    "culture africaine", "radio en ligne", "radio Afrique",
  ],
  authors: [{ name: "U.R. Kim Web Radio", url: "https://urkimfm.vercel.app" }],
  creator: "Miriam & Bless — Université Révérend Kim",
  publisher: "U.R. Kim Web Radio",
  category: "Radio & Podcast",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: "/logo.jpeg",
    shortcut: "/logo.jpeg",
    apple: "/logo.jpeg",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://urkimfm.vercel.app",
    siteName: "U.R. Kim Web Radio",
    title: "U.R. Kim Web Radio | La voix de l'université",
    description:
      "La web radio officielle de l'Université Révérend Kim — émissions, podcasts, actualités et culture, disponibles 24h/24.",
    images: [
      {
        url: "/logo.jpeg",
        width: 800,
        height: 800,
        alt: "U.R. Kim Web Radio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "U.R. Kim Web Radio | La voix de l'université",
    description:
      "Émissions d'information, podcasts et culture de l'Université Révérend Kim — en direct 24h/24.",
    images: ["/logo.jpeg"],
    creator: "@urkimradio",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className={`${inter.className} bg-background text-foreground antialiased`}>
        <Navbar />
        <main className="min-h-screen pt-16">{children}</main>
        <Footer />
        <RadioPlayer />
      </body>
    </html>
  );
}
