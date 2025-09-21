import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "IK Digital Hub",
  description: "Innovative Web Solutions with Elegance & Precision",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-gray-50 text-gray-900">
        {/* Navbar */}
        <Navbar />

        {/* Main Content */}
        <main className="flex-1 container mx-auto px-6 py-10">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white text-center py-4 text-sm">
          © {new Date().getFullYear()} IK Digital Hub | Crafted with ingenuity
        </footer>
      </body>
    </html>
  );
}
