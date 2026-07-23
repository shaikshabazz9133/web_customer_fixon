import type { Metadata } from "next";
import "./globals.css";
import GlobalLoaderClient from "@/components/GlobalLoaderClient";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "Fixon - High Quality Service",
  description:
    "Premium service booking platform for AC, Refrigerator, Washing Machine, and more",
  icons: {
    icon: "/fixon.jpeg",
    shortcut: "/fixon.jpeg",
    apple: "/fixon.jpeg",
  },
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
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: { borderRadius: "12px", fontFamily: "inherit" },
            error: { duration: 5000 },
          }}
        />
      </body>
    </html>
  );
}
