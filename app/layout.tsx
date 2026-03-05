import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "krinAI - Intelligent Website Management",
  description: "Automate your website operations with AI-powered monitoring, maintenance, and optimization.",
  keywords: ["website management", "AI", "DevOps", "monitoring", "automation", "infrastructure"],
  authors: [{ name: "krinAI" }],
  openGraph: {
    title: "krinAI - Intelligent Website Management",
    description: "Automate your website operations with AI-powered monitoring, maintenance, and optimization.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-body min-h-screen bg-background text-foreground`}
      >
        <div className="relative min-h-screen bg-grid">
          {/* Gradient overlay */}
          <div className="pointer-events-none fixed inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent" />
          {children}
        </div>
      </body>
    </html>
  );
}
