import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lia wird 18 — Vorhang auf!",
  description: "Eine Einladung zu Oper und Abendessen von Götti Patrick.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <html lang="de">
      <head>
        <link rel="preload" href={`${basePath}/mit-18.mp3`} as="audio" type="audio/mpeg" />
      </head>
      <body>{children}</body>
    </html>
  );
}
