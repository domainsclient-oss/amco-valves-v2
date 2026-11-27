import { getProductContent, productMetadata } from "@/lib/product-content";
import { content } from "./content";
import ProductView from "./view";

// The data is editable from the admin dashboard (saving there refreshes this page immediately).
export const revalidate = 86400;

// Title, description, keywords and share image from the admin (SEO tab).
export const generateMetadata = () => productMetadata("piston-valve/small-bore-non-ibr-ibr", content);

export default async function SmallBorePistonValvePage() {
  return <ProductView content={await getProductContent("piston-valve/small-bore-non-ibr-ibr", content)} />;
}
