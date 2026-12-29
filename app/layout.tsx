import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sanmuktechnologies.com"),
  title: {
    default: "Sanmuk Technologies | Custom Software, Web Applications & Enterprise Solutions",
    template: "%s | Sanmuk Technologies",
  },
  description:
    "Sanmuk Technologies is a software development and IT solutions company delivering custom software, web applications, ERP platforms, business automation and enterprise software services.",
  keywords: [
    "Sanmuk Technologies",
    "custom software development",
    "web application development",
    "ERP solutions",
    "enterprise software",
    "business automation",
    "IT consulting",
  ],
  openGraph: {
    type: "website",
    url: "https://sanmuktechnologies.com",
    siteName: "Sanmuk Technologies",
    title: "Sanmuk Technologies | Custom Software, Web Applications & Enterprise Solutions",
    description:
      "Custom software, web applications, ERP platforms and enterprise solutions that simplify operations and move business forward.",
    images: [{ url: "/sanmuk-logo.png", width: 1024, height: 341, alt: "Sanmuk Technologies" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanmuk Technologies",
    description:
      "Custom software, web applications, ERP platforms and enterprise solutions that simplify operations and move business forward.",
    images: ["/sanmuk-logo.png"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/sanmuk-logo.png" },
};

export const viewport: Viewport = {
  themeColor: "#0E2A52",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
