import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "G3rsonBR — Portfolio",
  description: "Portfólio de G3rsonBR — Desenvolvedor Web Full Stack",
  metadataBase : new URL("https://g3rsonbr.dev/"),
  openGraph: {
    title: "G3rsonBR — Portfolio",
    description: "Portfólio de G3rsonBR — Desenvolvedor Web Full Stack",
    url: "https://g3rsonbr.dev",
    siteName: "G3rsonBR",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "G3rsonBR — Portfolio",
    description: "Portfólio de G3rsonBR — Desenvolvedor Web Full Stack",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://g3rsonbr.dev",
  },
  icons: {
    icon: "/images/favicon.ico",
  },
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-br"
      className={cn("dark", "h-full", "antialiased", "scroll-smooth", geistSans.variable, geistMono.variable, "font-sans")}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "G3rsonBR",
              url: "https://g3rsonbr.dev",
              jobTitle: "Desenvolvedor Web Full Stack",
              sameAs: [
                "https://github.com/g3rsonbr",
                "https://linkedin.com/in/g3rsonbr",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
