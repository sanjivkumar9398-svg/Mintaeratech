import type { Metadata, Viewport } from "next";
import "@fontsource/poppins/300.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/montserrat/600.css";
import "@fontsource-variable/mona-sans/index.css";
import "@fontsource/montserrat/700.css";
import "./globals.css";
import Header from "@/components/Header";
import { Footer } from "@/components/SectionsBottom";
import BackToTop from "@/components/BackToTop";

export const metadata: Metadata = {
  title: "Mintaera | Your team and your AI, sorted.",
  description:
    "Mintaera is a growth partner for software engineering, data & AI, consulting and optimization. Business Growth. Sales Strategy. Revenue Acceleration.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Mintaera | Your team and your AI, sorted.",
    description: "Software, data & AI, consulting and optimization for companies that choose to grow.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0B2420" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
