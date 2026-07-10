import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const fredoka = localFont({
  src: [
    {
      path: "../public/fonts/Fredoka/static/Fredoka-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Fredoka/static/Fredoka-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/Fredoka/static/Fredoka-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-fredoka",
  display: "swap",
});

const manrope = localFont({
  src: [
    {
      path: "../public/fonts/Manrope/static/Manrope-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Manrope/static/Manrope-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Manrope/static/Manrope-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/Manrope/static/Manrope-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Frostworks — soft serve, made deliberately",
  description:
    "An artisanal soft-serve company. Pick your flavors, build your cone or cup, and pull the lever yourself.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fredoka.variable} ${manrope.variable}`}>
      <body className="font-body text-steel-800 antialiased">{children}</body>
    </html>
  );
}