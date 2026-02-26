import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LUMA Interiors — Designing Spaces That Reflect You",
  description:
    "Award-winning interior design studio crafting residential, commercial, and office spaces with timeless minimalism. Book a free consultation today.",
  keywords:
    "interior design, minimalist interiors, residential design, commercial design, London interior designer",
  openGraph: {
    title: "LUMA Interiors — Designing Spaces That Reflect You",
    description:
      "Award-winning interior design studio. Timeless minimalism crafted to reflect you.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
