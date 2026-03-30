import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Unique Boutique | Handcrafted Gota, Mukesh & Karahi Embroidery",
  description: "Exquisite hand-embroidered traditional clothing from Bahawalpur. Shop authentic Gota work, Mukesh embroidery, and Karahi craftsmanship online.",
  keywords: ["gota work", "mukesh embroidery", "karahi work", "Pakistani traditional clothing", "handcrafted embroidery", "Bahawalpur crafts"],
  authors: [{ name: "Unique Boutique" }],
  openGraph: {
    title: "Unique Boutique | Traditional Embroidery Art",
    description: "Handcrafted Gota, Mukesh & Karahi embroidery from Bahawalpur",
    type: "website",
    locale: "en_PK",
  },
  icons: {
    icon: '/data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">✨</text></svg>',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-ivory">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
