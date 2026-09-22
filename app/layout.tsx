import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { LocaleProvider } from "@/lib/locale-context";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const SITE_URL = "https://geoffroybl.dev"; // placeholder domain — update once the real domain is chosen and DNS is set up

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Geoffroy Boccon-Liaudet — Software Engineer, Full Stack",
  description:
    "Full stack software engineer portfolio — 4 self-hosted production projects, infra on Hetzner with Docker, Coolify and Traefik.",
  openGraph: {
    title: "Geoffroy Boccon-Liaudet — Software Engineer, Full Stack",
    description:
      "Full stack software engineer portfolio — 4 self-hosted production projects, infra on Hetzner with Docker, Coolify and Traefik.",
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
