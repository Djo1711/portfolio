import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Geoffroy Boccon-Liaudet — Software Engineer",
  description: "Full Stack Software Engineer portfolio.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
