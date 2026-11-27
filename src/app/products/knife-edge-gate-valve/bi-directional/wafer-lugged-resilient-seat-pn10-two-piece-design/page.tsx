import { getProductContent, productMetadata } from "@/lib/product-content";
import { content } from "./content";
import ProductView from "./view";

// The data is editable from the admin dashboard (saving there refreshes this page immediately).
export const revalidate = 86400;

// Title, description, keywords and share image from the admin (SEO tab).
export const generateMetadata = () => productMetadata("knife-edge-gate-valve/bi-directional/wafer-lugged-resilient-seat-pn10-two-piece-design", content);

export default async function BiDirectionalWaferTwoPiecePage() {
  return <ProductView content={await getProductContent("knife-edge-gate-valve/bi-directional/wafer-lugged-resilient-seat-pn10-two-piece-design", content)} />;
}
