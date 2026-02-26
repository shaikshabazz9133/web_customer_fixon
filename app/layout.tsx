import type { Metadata } from "next";
import "./globals.css";
import GlobalLoaderClient from "@/components/GlobalLoaderClient";

export const metadata: Metadata = {
  title: "Fixon - High Quality Service",
  description:
    "Premium service booking platform for AC, Refrigerator, Washing Machine, and more",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <GlobalLoaderClient />
      </body>
    </html>
  );
}
