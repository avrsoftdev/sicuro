import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sicuro India | Industrial Safety, Built Around People",
  description:
    "Reliable industrial safety products and personal protective equipment for India's workforce. Explore Sicuro India's range of PPE and workplace safety solutions.",
  keywords: ["industrial safety", "PPE", "safety equipment", "Sicuro India", "Noida"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
