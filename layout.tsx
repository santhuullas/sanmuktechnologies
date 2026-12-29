import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sanmuk Technologies | Enterprise Software & Digital Solutions",
  description: "Sanmuk Technologies builds business software, ERP solutions and modern web applications.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
