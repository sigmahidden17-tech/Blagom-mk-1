import { getProductsByIds, getSets } from "@/features/catalog/server/repository";
import { Bestsellers } from "@/features/marketing/components/Bestsellers";
import { CorporateTeaser } from "@/features/marketing/components/CorporateTeaser";
import { Hero } from "@/features/marketing/components/Hero";
import { InstagramStrip } from "@/features/marketing/components/InstagramStrip";
import { Occasions } from "@/features/marketing/components/Occasions";
import { Personalization } from "@/features/marketing/components/Personalization";
import { Quote } from "@/features/marketing/components/Quote";
import { Values } from "@/features/marketing/components/Values";
import { Ways } from "@/features/marketing/components/Ways";
import { NewsletterForm } from "@/features/newsletter/components/NewsletterForm";

const FEATURED = ["winter-together", "rizdvianyi-nabir", "festive-carousel", "bili-rukavychky"];

export default async function HomePage() {
  const [featured, all] = await Promise.all([getProductsByIds(FEATURED), getSets()]);
  return (
    <>
      <Hero />
      <Ways />
      <Occasions />
      <Bestsellers featured={featured} all={all} />
      <Personalization />
      <CorporateTeaser />
      <Quote />
      <InstagramStrip />
      <NewsletterForm />
      <Values />
    </>
  );
}
