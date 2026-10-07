import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { LocaleProvider } from "@/lib/locale-context";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Geoffroy Boccon-Liaudet - Data & AI Engineer",
  description:
    "Data & AI engineer portfolio - personal and group projects, self-hosted infra on Hetzner with Docker, Coolify and Traefik.",
  openGraph: {
    title: "Geoffroy Boccon-Liaudet - Data & AI Engineer",
    description:
      "Data & AI engineer portfolio - personal and group projects, self-hosted infra on Hetzner with Docker, Coolify and Traefik.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
