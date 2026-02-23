import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SieduAI - AI Agent Customer Service untuk Bisnis Anda",
  description:
    "Hemat Waktu, Biaya, dan Scale Up Bisnis anda 10X dengan AI Agent Ecosystem. Jawab semua pertanyaan customer, closing penjualan otomatis 24/7.",
  keywords: [
    "AI chatbot",
    "customer service",
    "AI agent",
    "omnichannel",
    "CRM",
    "Indonesia",
  ],
  authors: [{ name: "SieduAI" }],
  openGraph: {
    title: "SieduAI - AI Agent Customer Service untuk Bisnis Anda",
    description:
      "Hemat Waktu, Biaya, dan Scale Up Bisnis anda 10X dengan AI Agent Ecosystem.",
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
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}
