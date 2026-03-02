import type { Metadata } from "next";
import { Space_Grotesk, Crimson_Pro, Space_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./navbar";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const crimsonPro = Crimson_Pro({
  variable: "--font-crimson-pro",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Meramu Biru - Kinetic Verse",
  description: "A digital poetry archive.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${spaceGrotesk.variable} ${crimsonPro.variable} ${spaceMono.variable} font-sans antialiased text-ink bg-bg min-h-screen relative overflow-x-hidden selection:bg-accent selection:text-bg`}>
        <div className="bg-noise" aria-hidden="true"></div>
        <Navbar />

        <main className="relative min-h-screen w-full px-6 pt-32 pb-20 flex flex-col max-w-[1400px] mx-auto">
          {children}
        </main>
      </body>
    </html>
  );
}
