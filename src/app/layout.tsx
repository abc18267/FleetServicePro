import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "FleetService Pro | Heavy-Duty Truck Repair & Fleet Maintenance",
    template: "%s | FleetService Pro",
  },
  description:
    "Expert heavy-duty truck repair and fleet maintenance in the greater St. Louis metro area. ASE-certified technicians, 24/7 mobile service, and custom fleet programs. Call (618) 555-0142.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "FleetService Pro",
    title: "FleetService Pro | Heavy-Duty Truck Repair & Fleet Maintenance",
    description:
      "Expert heavy-duty truck repair and fleet maintenance in the greater St. Louis metro area.",
  },
  twitter: {
    card: "summary_large_image",
    title: "FleetService Pro | Heavy-Duty Truck Repair & Fleet Maintenance",
    description:
      "Expert heavy-duty truck repair and fleet maintenance in the greater St. Louis metro area.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
