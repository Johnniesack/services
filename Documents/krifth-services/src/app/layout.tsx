
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Krifth Services | Find the right business partners",
  description:
    "Discover suppliers, manufacturers and trusted service providers for your business with Krifth.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
