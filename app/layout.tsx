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
  "Explore Muzzamil Rasully’s client-facing AI engineering work in London, from discovery to deployment. See LangGraph agents, RAG, LLM evaluations and AWS projects.";

export const metadata: Metadata = {
  title: "Muzzamil Rasully | AI Engineering & Forward Deployment, London",
  description,
  authors: [{ name: "Muzzamil Rasully" }],
  openGraph: {
    title: "Muzzamil Rasully | AI Engineering & Forward Deployment, London",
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
