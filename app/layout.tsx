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
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
