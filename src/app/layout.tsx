import type { Metadata } from "next";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import NewsletterSection from "@/components/home/NewsletterSection";
import Footer from "@/components/layout/Footer";
import StorefrontChrome from "@/components/layout/StorefrontChrome";
import Header from "@/components/layout/Header";
import { AuthProvider } from "@/context/AuthContext";
import { siteConfig } from "@/config/site.config";
import { fontClassName } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fontClassName} h-full`}>
      <body className="flex min-h-full flex-col bg-cream text-dark">
        <AuthProvider>
          <div className="flex min-h-screen flex-col overflow-x-clip bg-cream text-dark [--announcement-height:40px] min-[750px]:[--announcement-height:46px]">
            <StorefrontChrome>
              <AnnouncementBar />
              <Header />
            </StorefrontChrome>
            <main className="flex-1">{children}</main>
            <StorefrontChrome>
              <NewsletterSection />
              <Footer />
            </StorefrontChrome>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
