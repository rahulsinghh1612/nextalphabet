import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import { BuildFooter } from "@/components/build-footer";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
});

export const metadata: Metadata = {
  title: {
    default: "Build — A practical series by Next Alphabet",
    template: "%s | BUILD",
  },
  description:
    "A practical series about turning an idea into a real product, from Next Alphabet founder Rahul Singh.",
};

export default function BuildLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`build-paper ${inter.variable} ${newsreader.variable}`}>
      <body className="font-sans text-foreground antialiased">
        {children}
        <BuildFooter />
      </body>
    </html>
  );
}
