import type { Metadata, Viewport } from "next";
import "./studio.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://thetechtune.com"),
  icons: { icon: "/studio-icon.svg" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- This root layout serves the studio route group. */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400..800&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
