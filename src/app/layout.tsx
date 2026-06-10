import type { Metadata } from "next";
import { Orbitron, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/ui/CustomCursor";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "NEXUS-7 | Augment Your Reality",
  description: "Seamless neural-machine interface protocols. Transcend biological limitations. Enter the next phase of human evolution with the NEXUS-7 core.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${orbitron.variable} ${inter.variable} ${jetbrainsMono.variable} bg-background text-on-surface font-body-md antialiased selection:bg-primary-container selection:text-on-primary-container relative`}
      >
        <div className="scanlines"></div>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
