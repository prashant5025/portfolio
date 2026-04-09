import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { ThemeProvider } from "@/context/ThemeContext";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Prashant Singh | Full Stack & AI/ML Engineer",
  description:
    "Portfolio of Prashant Singh — Full Stack Engineer & AI/ML specialist with 5+ years of experience building scalable systems, LLM applications, and AI-driven platforms.",
  keywords: [
    "Prashant Singh",
    "Full Stack Engineer",
    "AI ML Engineer",
    "Machine Learning",
    "LLM",
    "Next.js",
    "React",
    "Portfolio",
  ],
  authors: [{ name: "Prashant Singh" }],
  openGraph: {
    title: "Prashant Singh | Full Stack & AI/ML Engineer",
    description:
      "Full Stack Engineer & AI/ML specialist building scalable systems and LLM applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`} suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
