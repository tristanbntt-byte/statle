import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "STATLE — Seven stats. One daily challenge.",
  description: "A daily number-guessing game. Seven niche stats, seven chances to get close, one score out of 7,000.",
  applicationName: "STATLE",
  themeColor: "#10130f",\n  manifest: "/manifest.webmanifest",\n  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "STATLE",
    description: "Seven stats. One daily challenge. How close can you get?",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
