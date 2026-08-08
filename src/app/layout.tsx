import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Accredian Enterprise | Future-Ready Learning",
  description:
    "An original, responsive enterprise learning experience inspired by Accredian, built with Next.js, Tailwind CSS and Framer Motion.",
};

// Lock the layout viewport to the desktop design width (1440px) on every
// device. Mobile/tablet browsers then auto-scale (zoom) the whole page to
// fit the physical screen instead of re-flowing it, so the geometry you see
// on your laptop is pixel-for-pixel identical everywhere — just zoomed.
// Desktop browsers ignore this meta tag entirely, so nothing changes there.
export const viewport: Viewport = {
  width: 1440,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#eef3f7]">
        <div className="site-frame">
          {children}
        </div>
      </body>
    </html>
  );
}