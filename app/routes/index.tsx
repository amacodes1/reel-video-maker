"use client";

import Nav from "@/components/landing/Nav";
import Hero from "@/components/landing/Hero";
import TrustedBy from "@/components/landing/TrustedBy";
import Workflow from "@/components/landing/Workflow";
import Features from "@/components/landing/Features";
import TemplatesPreview from "@/components/landing/TemplatesPreview";
import Testimonials from "@/components/landing/Testimonials";
import Pricing from "@/components/landing/Pricing";
import FAQ from "@/components/landing/FAQ";
import CTAFooter from "@/components/landing/CTAFooter";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      <Nav />
      <Hero />
      <TrustedBy />
      <Workflow />
      <Features />
      <TemplatesPreview />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTAFooter />
    </div>
  );
}
