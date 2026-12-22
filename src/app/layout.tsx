import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Shell } from "@/components/Site";
export const metadata: Metadata = {
  title: "Dental Web Studio — Websites That Help Dental Clinics Grow",
  description: "Premium dental clinic website development with WhatsApp appointment booking, Google Maps, doctor profiles and mobile-first design.",
  openGraph: { title: "Dental Web Studio", description: "Websites That Help Dental Clinics Grow.", type: "website" },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body className="antialiased"><Shell>{children}</Shell></body></html>;
}
import { Analytics } from "@vercel/analytics/next";
<body>
  {children}
  <Analytics />
</body>