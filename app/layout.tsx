import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RadioPlayer from "@/components/RadioPlayer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "U.R. Kim Web Radio | La voix de l'université",
  description:
    "La web radio officielle de l'Université Révérend Kim. Émissions, podcasts, actualités universitaires, information et culture.",
  keywords: ["web radio", "université", "Kim", "campus", "podcast", "radio universitaire"],
  icons: {
    icon: "/logo.jpeg",
    shortcut: "/logo.jpeg",
    apple: "/logo.jpeg",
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
