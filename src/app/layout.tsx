import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Svasti Nepal | Universal Health Ecosystem",
  description: "Serving the underserved. Bringing digital health equity to the most remote mountains of Nepal.",
  keywords: ["Svasti Nepal", "Healthcare", "Nepal", "Digital Health", "Telemedicine", "Universal Health"],
  authors: [{ name: "Svasti Nepal" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Svasti Nepal | Universal Health Ecosystem",
    description: "The unified digital health platform for Nepal. Serving all 77 districts.",
    siteName: "Svasti Nepal",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${inter.variable} antialiased`}
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
