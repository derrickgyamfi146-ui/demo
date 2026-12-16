import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { Products } from "@/components/products";
import { Reviews } from "@/components/reviews";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhyUs } from "@/components/why-us";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Products />
        <WhyUs />
        <Reviews />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
