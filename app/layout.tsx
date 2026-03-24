import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { GraphProvider } from "@/lib/graph-context";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Behavioral Signal Graph | Abnormal AI",
  description: "Interactive behavioral signal graph for GTM agent platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <GraphProvider>{children}</GraphProvider>
      </body>
    </html>
  );
}
