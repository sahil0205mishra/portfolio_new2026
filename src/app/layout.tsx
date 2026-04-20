import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sahil Mishra | Full Stack Developer & AI/ML Engineer",
  description:
    "Portfolio of Sahil Mishra — Full Stack Developer & AI/ML Engineer. Building scalable web applications, AI-powered systems, and cloud-based solutions. AWS, SAP, and Oracle certified.",
  keywords: [
    "Sahil Mishra",
    "Full Stack Developer",
    "AI Engineer",
    "ML Engineer",
    "React",
    "Next.js",
    "Node.js",
    "Portfolio",
    "AWS Certified",
  ],
  authors: [{ name: "Sahil Mishra" }],
  openGraph: {
    title: "Sahil Mishra | Full Stack Developer & AI/ML Engineer",
    description:
      "Building scalable web applications, AI-powered systems, and cloud-based solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
