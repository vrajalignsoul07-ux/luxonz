import BestSellerSection from "@/components/product/BestSellerSection";
import CertificationGarlandStrip from "@/components/home/CertificationGarlandStrip";
import ClientReviewsSection from "@/components/home/ClientReviewsSection";
import CollectionsCarousel from "@/components/home/CollectionsCarousel";
import ConsultationSection from "@/components/home/ConsultationSection";
import DiamondShapesSection from "@/components/home/DiamondShapesSection";
import DiscoverStylesSection from "@/components/home/DiscoverStylesSection";
import HeroSection from "@/components/home/HeroSection";
import JournalSection from "@/components/home/JournalSection";
import NewsletterSection from "@/components/home/NewsletterSection";
import ResponsibilityBanner from "@/components/home/ResponsibilityBanner";
import RingCollectionSection from "@/components/home/RingCollectionSection";
import YourRingBanner from "@/components/home/YourRingBanner";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CertificationGarlandStrip />
      <RingCollectionSection />
      <ResponsibilityBanner />
      <CollectionsCarousel />
      <DiscoverStylesSection />
      <YourRingBanner />
      <DiamondShapesSection />
      <BestSellerSection />
      <ConsultationSection />
      <JournalSection />
      <ClientReviewsSection />
      <NewsletterSection />
    </>
  );
}
