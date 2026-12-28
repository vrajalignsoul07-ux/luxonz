import { Suspense } from "react";
import SearchResults from "@/components/product/SearchResults";

export const metadata = { title: "Search Results | Luxonz" };

export default function SearchPage() {
  return (
    <Suspense fallback={<p className="py-16 text-center">Searching…</p>}>
      <SearchResults />
    </Suspense>
  );
}
