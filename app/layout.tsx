import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CleanSlate Exterior Care - Professional Cleaning Services",
  description: "Get 50% off your first quote on professional exterior cleaning services. Available daily 3pm-9pm.",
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
