
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Toaster } from "sonner";

import "./globals.css";
import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Blockchain Vault — Your Crypto. Your Keys. Your Control.",
  description:
    "Take control of your digital assets with Blockchain Vault. Monitor your crypto, explore XRP and XRPL, and learn about secure self-custody.",
  applicationName: "Blockchain Vault",
  keywords: [
    "Blockchain Vault",
    "Crypto Wallet",
    "XRP",
    "XRPL",
    "Self Custody",
    "Digital Assets",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${jakarta.variable} ${jetbrains.variable}`}>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />

        <Toaster
          theme="dark"
          position="bottom-right"
          richColors
          closeButton
        />
      </body>
    </html>
  );
}
