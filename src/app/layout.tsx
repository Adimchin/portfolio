import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

/*
  Three fonts, each with one job:
  - Fraunces: serif display type, the newspaper voice
  - IBM Plex Sans: normal reading text
  - IBM Plex Mono: field labels, captions, spec tables
  next/font downloads and self-hosts them, so there is no extra
  request to Google when a visitor loads the page.
*/
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Nkoro Fortune — Full-Stack Developer",
  description:
    "Portfolio of Nkoro Fortune, a full-stack developer building complete web products with Next.js, React, TypeScript, Node.js, Express and Postgres.",
};

/*
  This tiny script runs before the page is painted. It checks whether
  the visitor picked a theme last time (localStorage), and if not, it
  follows their device setting. Setting the "dark" class this early
  stops the page flashing the wrong colours on load.
*/
const themeScript = `
  try {
    var saved = localStorage.getItem("theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (saved === "dark" || (!saved && prefersDark)) {
      document.documentElement.classList.add("dark");
    }
  } catch (e) {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${plexSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full bg-paper font-sans text-ink">
        {children}
      </body>
    </html>
  );
}
