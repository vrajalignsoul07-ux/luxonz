import variants from "@/content/fine-jewelry/bellarose.json";
import ProductDetail, { type DetailProps } from "./ProductDetail";

export default function BellaroseDetail(props: DetailProps) {
  return <ProductDetail {...props} variants={variants} />;
}
