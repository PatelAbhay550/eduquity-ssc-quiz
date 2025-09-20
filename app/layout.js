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

export const metadata = {
  title: "Eduquity SSC Quiz - Advanced SSC Examination Platform",
  description: "Experience the most advanced SSC examination platform with real exam interface, live proctoring features, and comprehensive question banks for SSC aspirants.",
  keywords: "ssc quiz, ssc exam, government job preparation, online quiz platform, ssc practice test, competitive exam",
  authors: [{ name: "Eduquity" }],
  openGraph: {
    title: "Eduquity SSC Quiz - Advanced SSC Examination Platform",
    description: "Experience the most advanced SSC examination platform with real exam interface and live proctoring features",
    type: "website",
  },
};export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

