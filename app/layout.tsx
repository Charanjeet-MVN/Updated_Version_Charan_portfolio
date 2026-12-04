import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { SITE_IDENTITY } from "@/data/site";
import { CustomCursor } from "@/components/shared/custom-cursor";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${SITE_IDENTITY.name} — ${SITE_IDENTITY.positioning}`,
    template: `%s | ${SITE_IDENTITY.name}`,
  },
  description: `${SITE_IDENTITY.name} — ${SITE_IDENTITY.positioning}.`,
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },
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
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}

