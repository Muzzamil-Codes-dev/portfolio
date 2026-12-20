import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const description =
  "Muzzamil Rasully is a Financial Data Analyst at Société Générale in London. Previously an AI Engineer at Ginseng. Explore Python, SQL, credit risk modelling and AI evaluation projects.";

export const metadata: Metadata = {
  title: "Muzzamil Rasully — Financial Data Analyst & AI Engineer, London",
  description,
  authors: [{ name: "Muzzamil Rasully" }],
  openGraph: {
    title: "Muzzamil Rasully — Financial Data Analyst",
    description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-GB"
      suppressHydrationWarning
      className={inter.variable}
    >
      {/* Browser extensions (e.g. Grammarly) add attributes to <body> before hydration. */}
      <body className="bg-bg font-sans text-ink antialiased" suppressHydrationWarning>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
