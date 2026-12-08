import React from "react";
import { HeroSection } from "@/lib/types";
import { HeroIntro } from "./hero/HeroIntro";

type HeroProps = {
  hero: HeroSection;
  projectCount?: number;
};

const Hero = ({ hero, projectCount }: HeroProps) => {
  return (
    <section
      className="relative scroll-mt-24 pb-16 pt-24 md:pb-20 md:pt-32"
      id="home"
    >
      {/* Pure CSS atmospheric mesh + crisp architectural grid (zero SVG blur cost) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-10 bottom-0 overflow-hidden"
      >
        <div
          className="absolute left-1/2 top-0 h-[34rem] w-[60rem] -translate-x-1/2 rounded-full opacity-80 blur-[120px]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 35%, rgba(124, 58, 237, 0.24) 0%, rgba(14, 165, 233, 0.12) 45%, transparent 72%)",
          }}
        />
        <div className="bg-architectural-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black_30%,transparent_80%)]" />
      </div>

      <div className="relative z-10 flex justify-center">
        <div className="flex w-full max-w-5xl flex-col items-center px-2">
          <HeroIntro hero={hero} projectCount={projectCount} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
