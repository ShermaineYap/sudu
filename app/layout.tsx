import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sudu: how many spoons of sugar are in your mamak drink?",
  description: "Sourced sugar estimates for teh tarik, kopi, Milo and other Malaysian drinks, shown as teaspoons.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#7a3b12",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-MY">
      <body>{children}</body>
    </html>
  );
}
