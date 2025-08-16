import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Header from "@/components/Header";
import StateSelectorFull from "@/components/StateSelectorFull";
import Footer from "@/components/Footer";
import { StateProvider } from "@/contexts/StateContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "todotravel.in - Northeast India Travel Specialist",
  description: "Discover the beauty of Northeast India with todotravel.in. Explore Arunachal Pradesh, Assam, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, and Tripura with our expert travel packages.",
  keywords: ["Northeast India travel", "Arunachal Pradesh", "Assam", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Sikkim", "Tripura", "travel packages", "tourism", "todotravel.in"],
  authors: [{ name: "todotravel.in Team" }],
  openGraph: {
    title: "todotravel.in - Northeast India Travel Specialist",
    description: "Discover the beauty of Northeast India with todotravel.in. Explore 8 amazing states with unique cultures and landscapes.",
    url: "https://todotravel.in",
    siteName: "todotravel.in",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "todotravel.in - Northeast India Travel Specialist",
    description: "Discover the beauty of Northeast India with todotravel.in",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <StateProvider>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
          <Toaster />
        </StateProvider>
      </body>
    </html>
  );
}
