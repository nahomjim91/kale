"use client";

import FeatuerProducts from "@/components/Home/FeatuerProducts";
import HeroCarousel from "@/components/Home/HeroCarousel";

export default function Home() {
  return (
    <div className="flex flex-col gap-12 md:gap-24">
      <HeroCarousel />
      <FeatuerProducts />
      {/* brand statement */}
      <div className="flex items-center justify-center">
        <div className="flex flex-col md:flex-row items-center gap-3 md:gap-4">
          {/* Line - horizontal on desktop, vertical on mobile */}
          <div className="h-0.5 w-24 md:h-14 md:w-0.5 rounded-full bg-charcoal opacity-50" />

          {/* Text */}
          <h3 className="text- tracking-widest  text-center md:text-left">
            Designed with restraint. Made to last.
          </h3>
        </div>
      </div>
      <div></div>
    </div>
  );
}
