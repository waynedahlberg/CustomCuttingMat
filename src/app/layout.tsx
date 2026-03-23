import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cutting mat bg generator",
  description:
    "Fully customizable SVG cutting mat. Adjust size, grid, ticks, colors, and typography. Use it for backgrounds and wallpapers.",
  openGraph: {
    title: "Cutting mat bg generator",
    description:
      "Fully customizable SVG cutting mat. Adjust size, grid, ticks, colors, and typography.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@400;500;600&family=Space+Mono:wght@400;700&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={[
          GeistSans.variable,
          GeistMono.variable,
          // Google Fonts vars injected at runtime via <link> in production
          // "--font-inter", "--font-space-grotesk", "--font-space-mono", "--font-dm-mono"
          "h-full font-mono antialiased",
        ].join(" ")}
      >
        <NuqsAdapter>{children}</NuqsAdapter>
      </body>
    </html>
  );
}
