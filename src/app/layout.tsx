import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-ahsan.vercel.app"),
  title: {
    default: "Ahsan Rizaqu — Web Developer & IT Student",
    template: "%s | Ahsan Rizaqu",
  },
  description:
    "Portfolio Ahsan Rizaqu, mahasiswa Manajemen Informatika, web developer, dan teknisi perangkat mobile dari Kediri.",
  keywords: [
    "Ahsan Rizaqu",
    "Web Developer Kediri",
    "Laravel Developer",
    "Next.js Developer",
    "Portfolio Mahasiswa IT",
  ],
  authors: [{ name: "Ahsan Rizaqu" }],
  openGraph: {
    title: "Ahsan Rizaqu — Web Developer & IT Student",
    description:
      "I build practical web applications and digital systems for real business operations.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("scroll-smooth", "font-sans", geist.variable)}>
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
