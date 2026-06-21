import type { Metadata } from "next";
import { BenchNine, Saira_Semi_Condensed } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { Header } from "@/components/layout/header";
import { SpotlightProvider } from "@/components/ui/spotlight-context";

const benchnine = BenchNine({
  variable: "--font-benchnine",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
});

const saira = Saira_Semi_Condensed({
  variable: "--font-saira",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nora Selva — Editorial & Portrait Photographer",
  description:
    "Editorial and portrait photographer based in Lisbon, working worldwide. Quiet, intentional images for people, brands, and the stories in between.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${benchnine.variable} ${saira.variable}`}>
      <body className="antialiased">
        <SmoothScroll>
          <SpotlightProvider radius={400}>
            <Header />
            {children}
          </SpotlightProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
