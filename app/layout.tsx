import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Glow Naturals | Natural Ghanaian Skincare in Kumasi",
  description:
    "Handmade natural skincare from Kumasi, Ghana. Shea glow cream, turmeric soap, rose water toner and baobab oil. Same-day delivery in Kumasi, nationwide across Ghana.",
};

export const viewport: Viewport = {
  themeColor: "#faf6ee",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jost.variable} bg-background antialiased`}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
