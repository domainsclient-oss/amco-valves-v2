import { ProductFamilyPage, productFamilyMetadata } from "@/components/products/ProductFamilyPage";

// Parent page listing this family's products; product edits in the admin refresh it within a minute.
export const revalidate = 86400;

export const generateMetadata = () => productFamilyMetadata("ptfe-sleeved-plug-valve");

export default function Page() {
  return <ProductFamilyPage slug="ptfe-sleeved-plug-valve" />;
}
