import type { Metadata } from "next";
import "./globals.css";
import ScrollProgress from "@/components/ScrollProgress";
import CustomCursor from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "Pasumarthi Meghana | AI & NLP Specialist",
  description: "Portfolio of Pasumarthi Meghana - Computer Science & Engineering Student specializing in AI, NLP, and Deep Learning",
  keywords: ["AI", "NLP", "Deep Learning", "Computer Vision", "Portfolio", "Pasumarthi Meghana"],
  authors: [{ name: "Pasumarthi Meghana" }],
  openGraph: {
    title: "Pasumarthi Meghana | AI & NLP Specialist",
    description: "Portfolio showcasing AI and NLP projects",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ScrollProgress />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
