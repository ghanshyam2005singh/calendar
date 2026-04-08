import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wall Calendar - Interactive Date & Notes",
  description: "Beautiful wall calendar with date range selection and persistent notes. Click dates to select a range and add your notes.",
  keywords: ["calendar", "wall calendar", "date range", "notes", "interactive"],
  authors: [{ name: "Your Name" }],
  viewport: "width=device-width, initial-scale=1",
  openGraph: {
    title: "Wall Calendar",
    description: "Beautiful interactive wall calendar with notes",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/calendar-icon.svg" />
      </head>
      <body className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black transition-colors duration-300">
        <div className="flex flex-col min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}