import type { Metadata } from "next";
import "./globals.css";
import NavHUD from "@/src/components/NavHUD";

export const metadata: Metadata = {
  title: "Synapse Mission Control",
  description: "An elite performance monitoring dashboard with a futuristic sleek interface.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-deep-black text-white selection:bg-neon-green selection:text-deep-black overflow-x-hidden">
        {/* Background Scanline */}
        <div className="fixed inset-0 scanline opacity-10 pointer-events-none z-50" />
        {children}
        <NavHUD />
      </body>
    </html>
  );
}
