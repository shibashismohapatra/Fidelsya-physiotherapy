import React from "react";
import HeroSection from "../sections/HeroSection";
import StatsSection from "../sections/StatsSection";
import ServicesSection from "../sections/ServicesSection";
import TeamSection from "../sections/TeamSection";
import BlogSection from "../sections/BlogSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <TeamSection />
      <BlogSection />
    </>
  );
}