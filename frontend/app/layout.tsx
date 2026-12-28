import "./globals.css";
import type { Metadata, Viewport } from "next";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Harikesh Verma — Engineer & Researcher",
  description:
    "Portfolio of Harikesh Verma: software engineering, machine learning research, distributed systems and cloud-native infrastructure.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07090f",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans">
        <Nav />
        <main className="container-page pt-12 sm:pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
