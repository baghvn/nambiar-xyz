import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vishnu Nambiar | Technology executive",
  description: "Vishnu Nambiar writes on technology operations, platforms and AI adoption.",
  openGraph: {
    title: "Vishnu Nambiar | Technology executive",
    description: "Vishnu Nambiar writes on technology operations, platforms and AI adoption.",
    url: "https://nambiar.xyz",
    siteName: "Vishnu Nambiar",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#f7f4ee] text-[#1c1b19] font-sans">
        <Nav />
        <main className="flex-1 pt-0">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
