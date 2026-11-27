import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutUs } from "@/components/AboutUs";
import { Products } from "@/components/Products";
import { Certificates } from "@/components/Certificates";
import { Gallery } from "@/components/Gallery";
import { ContactUs } from "@/components/ContactUs";
import { Footer } from "@/components/Footer";
import { Toaster } from "@/components/ui/toaster";
import { getHomeContent } from "@/lib/home-content";
import { seoMetadata } from "@/lib/seo";

// Saving from /admin refreshes the page immediately (on-demand revalidation); the daily
// revalidate is only a safety net. Keep it long: short intervals re-render every page on the
// server and quickly use up the Vercel Hobby CPU / ISR limits.
export const revalidate = 86400;

// Title, description, keywords and share image from the admin (SEO); empty fields keep the site defaults.
export async function generateMetadata() {
  return seoMetadata((await getHomeContent()).seo);
}

export default async function Home() {
  const content = await getHomeContent();

  return (
    <main className="relative">
      <Navbar content={content.header} />
      <Hero content={content.hero} />
      <AboutUs content={content.about} />
      <Products content={content.products} />
      <Certificates content={content.certificates} />
      <Gallery content={content.gallery} />
      <ContactUs content={content.contact} />
      <Footer content={content.footer} />
      <Toaster />
    </main>
  );
}
