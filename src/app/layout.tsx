import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Trustbar from "@/components/layout/Trustbar";
import WhatsAppFab from "@/components/layout/WhatsAppFab";
import { settings } from "@/data/settings";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Miza Group — Aannemer in de Randstad",
    template: "%s | Miza Group",
  },
  description:
    "Miza Group is een aannemer in de Randstad voor particuliere woningeigenaren en zakelijke opdrachtgevers. Bouwen, verbouwen en transformeren — vakkundig, rustig en zonder verrassingen.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className={inter.variable}>
      <body className="flex min-h-screen flex-col">
        <Trustbar items={settings.trustItems} />
        <Header settings={settings} />
        <main className="flex-1">{children}</main>
        <Footer settings={settings} />
        <WhatsAppFab number={settings.whatsapp} label={settings.whatsappLabel} />
      </body>
    </html>
  );
}
