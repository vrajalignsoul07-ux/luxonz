import ArcCarousel from "@/components/ui/ArcCarousel";
import { discoverStylesContent } from "@/content/home/discoverStyles";

export default function DiscoverStylesSection() {
  return (
    <ArcCarousel
      {...discoverStylesContent}
      headingId="discover-styles-heading"
      itemLabel="style"
      initialIndex={1}
      followDrag
    />
  );
}
