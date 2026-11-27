import { ProductFamilyPage, productFamilyMetadata } from "@/components/products/ProductFamilyPage";

// Parent page listing this family's products; product edits in the admin refresh it within a minute.
export const revalidate = 86400;

export const generateMetadata = () => productFamilyMetadata("gate-valve-for-fire-fighting");

export default function Page() {
  return <ProductFamilyPage slug="gate-valve-for-fire-fighting" />;
}
