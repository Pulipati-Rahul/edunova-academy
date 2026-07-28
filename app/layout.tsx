import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const sansFont = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const serifFont = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "EduNova Academy | Empowering Tomorrow's Leaders",
  description: "EduNova Academy is a premier educational institution trusted by thousands. Offering masterclasses and courses in Web Development, AI, Data Science, and UI/UX with professional career support.",
  metadataBase: new URL("https://edunova-academy.edu"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "EduNova Academy | Elite Private Education & Skills",
    description: "Empowering student careers with expert faculty, modular curricula, modern labs, and 100% placement support.",
    url: "https://edunova-academy.edu",
    siteName: "EduNova Academy",
    images: [
      {
        url: "/hero-illustration.jpg",
        width: 1200,
        height: 630,
        alt: "EduNova Academy Campus",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EduNova Academy | Elite Private Education",
    description: "Empowering student careers with expert faculty, modular curricula, modern labs, and 100% placement support.",
    images: ["/hero-illustration.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sansFont.variable} ${serifFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}


