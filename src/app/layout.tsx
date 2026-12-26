import type { Metadata } from "next";
import { Geist_Mono, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

/*
  Three fonts, each with one job:
  - Space Grotesk: big display headings
  - Inter: normal reading text
  - Geist Mono: small labels, dates and tags
  next/font downloads and self-hosts them, so there is no extra
  request to Google when a visitor loads the page.
*/
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${geistMono.variable} h-full antialiased`}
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
