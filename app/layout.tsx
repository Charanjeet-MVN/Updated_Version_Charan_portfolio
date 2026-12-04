import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { SITE_IDENTITY } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${SITE_IDENTITY.name} — ${SITE_IDENTITY.positioning}`,
    template: `%s | ${SITE_IDENTITY.name}`,
  },
  description: `${SITE_IDENTITY.name} — ${SITE_IDENTITY.positioning}.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-navy antialiased">
        {children}
      </body>
    </html>
  );
}

