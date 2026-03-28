"use client";

import { Hero } from "@/components/home/Hero";
import { Categories } from "@/components/home/Categories";
import { FeaturedCreators, InstagramCreators, YoutubeCreators } from "@/components/home/FeaturedCreators";
import { MarketplaceSteps } from "@/components/home/MarketplaceSteps";
import { BrandFeatures } from "@/components/home/BrandFeatures";
import { CaseStudies } from "@/components/home/CaseStudies";
import { Features } from "@/components/home/Features";
import { CTASection } from "@/components/home/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedCreators />
      <InstagramCreators />
      <YoutubeCreators />
      <Features />
      <MarketplaceSteps />
      <BrandFeatures />
      <CaseStudies />
      <CTASection />
    </>
  );
}
