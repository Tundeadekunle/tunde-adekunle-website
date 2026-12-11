import type { Metadata } from "next";
import { Archivo, Plus_Jakarta_Sans, JetBrains_Mono, Neonderthaw, Tilt_Neon } from "next/font/google";
import "./globals.css";
import { ProjectListProvider } from "@/components/ProjectListContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingPill } from "@/components/FloatingPill";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  axes: ["wdth"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600", "700"],
});

const neonderthaw = Neonderthaw({
  subsets: ["latin"],
  variable: "--font-neon",
  weight: "400",
});

const tiltNeon = Tilt_Neon({
  subsets: ["latin"],
  variable: "--font-tube",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Tunde Adekunle — Creative Developer, Web Designer & Product Builder",
  description:
    "Websites, brands & apps, designed, built and launched by Tunde Adekunle in Lagos, Nigeria for founders worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} ${neonderthaw.variable} ${tiltNeon.variable}`}
    >
      <body>
        <ProjectListProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingPill />
        </ProjectListProvider>
      </body>
    </html>
  );
}
