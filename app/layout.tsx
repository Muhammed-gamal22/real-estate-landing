import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteNavbar from "@/components/SiteNavbar";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { AuthProvider } from "@/contexts/AuthContext";
import { CustomLayout } from "@/layout/CustomLayout";
import { Toaster } from "sonner";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "عقاري",
  description: "عقاري",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen bg-[hsl(220_30%_7%)] text-[hsl(40_30%_95%)] font-body">
        <AuthProvider>
          <CustomLayout>
            <Toaster position="top-right" />
            <SiteNavbar />
            {children}
            <SiteFooter />
            <WhatsAppFloat />
          </CustomLayout>

        </AuthProvider>
      </body>
    </html>
  );
}
