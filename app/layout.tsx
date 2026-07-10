import type { Metadata } from "next";

import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://judeenwebstudio.com"),
  title: "AJS Web Studio | Website Designer & Developer",
  description:
    "AJS Web Studio designs and develops modern websites for NGOs, restaurants, gyms, ecommerce brands, and businesses.",
  keywords: [
    "AJS Web Studio",
    "website designer",
    "website developer",
    "NGO websites",
    "restaurant websites",
    "gym websites",
    "ecommerce websites",
    "WordPress development"
  ],
  openGraph: {
    title: "AJS Web Studio",
    description: "Building Websites That Grow Brands",
    type: "website",
    images: ["/images/agency-showcase.png"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-white text-ink antialiased dark:bg-ink dark:text-white">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
