import ArcCarousel from "@/components/ui/ArcCarousel";
import { diamondSlides } from "@/content/home/diamondSlides";

export default function DiamondShapesSection() {
  return (
    <ArcCarousel
      title="SHOP BY DIAMONDS"
      headingId="diamond-shapes-heading"
      itemLabel="diamond shape"
      items={diamondSlides}
      initialIndex={2}
    />
  );
}
