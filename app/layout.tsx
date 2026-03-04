import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: {
    default: "Nameera Naz — Senior Product Designer",
    template: "%s — Nameera Naz",
  },
  description:
    "Portfolio of Nameera Naz, a Senior Product Designer crafting thoughtful digital experiences that bridge user needs and business goals.",
  metadataBase: new URL("https://nameera.dev"),
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Nameera Naz — Senior Product Designer",
    description:
      "Portfolio of Nameera Naz, a Senior Product Designer crafting thoughtful digital experiences.",
    siteName: "Nameera Naz",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nameera Naz — Senior Product Designer",
    description:
      "Portfolio of Nameera Naz, a Senior Product Designer crafting thoughtful digital experiences.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
