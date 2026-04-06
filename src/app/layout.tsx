import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AutoMate AI Agency | Automatisation Intelligente",
  description:
    "Agence spécialisée dans l'automatisation par intelligence artificielle. Chatbots, agents IA, analyse de données et intégrations sur mesure.",
  keywords: ["IA", "automatisation", "chatbot", "agent IA", "machine learning", "AI agency"],
  openGraph: {
    title: "AutoMate AI Agency",
    description: "Automatisez votre business avec l'IA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
