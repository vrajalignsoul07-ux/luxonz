import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCollection, otherCollections } from "@/content/fine-jewelry/collections";
import CollectionPage from "@/components/collection/FineJewelry";
import LabDiamondsPage from "@/components/diamonds/LabDiamondsPage";
import BestSellerSection from "@/components/product/BestSellerSection";
import { ROUTES } from "@/constants/routes";

function formatCollectionTitle(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
}

async function CollectionContent({ params }: CollectionPageProps) {
  const { slug } = await params;
  if (slug === "diamonds" || slug === "lab-diamonds") return <LabDiamondsPage />;
  const collection = getCollection(slug);
  if (collection) return <CollectionPage collection={collection} />;
  if (!otherCollections.has(slug)) notFound();

  const title = formatCollectionTitle(slug);

  return (
    <>
      <section className="w-full border-b border-ivory-border bg-ivory-soft py-12 text-center sm:py-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <nav aria-label="Breadcrumb" className="mb-4 text-[12px] uppercase tracking-[0.14em] text-dark-60">
            <Link href={ROUTES.home} className="transition-colors hover:text-dark">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-dark">{title}</span>
          </nav>

          <h1 className="font-serif text-[32px] font-normal uppercase leading-tight tracking-[0.02em] text-dark sm:text-[42px]">
            {title}
          </h1>
          <p className="mx-auto mt-3 max-w-xl font-[family-name:var(--font-afacad)] text-[16px] leading-relaxed text-dark-70 sm:text-[18px]">
            Explore our curated {title.toLowerCase()} collection crafted with certified lab-grown diamonds.
          </p>
        </div>
      </section>
      <BestSellerSection />
    </>
  );
}

function CollectionHeroFallback() {
  return (
    <section
      aria-hidden="true"
      className="w-full border-b border-ivory-border bg-ivory-soft py-12 text-center sm:py-16"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center px-5 sm:px-8 lg:px-14">
        <div className="mb-4 h-3.5 w-32 rounded bg-ivory-border/70" />
        <div className="h-10 w-64 rounded bg-ivory-border/70 sm:h-12 sm:w-80" />
        <div className="mt-3 h-5 w-72 rounded bg-ivory-border/60 sm:w-96" />
      </div>
    </section>
  );
}

export default function CollectionRoute({ params }: CollectionPageProps) {
  return (
    <Suspense fallback={<CollectionHeroFallback />}>
      <CollectionContent params={params} />
    </Suspense>
  );
}
