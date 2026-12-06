import React from "react";
import { Spotlight } from "./ui/Spotlight";
import { HeroSection } from "@/lib/types";
import { HeroIntro } from "./hero/HeroIntro";

type HeroProps = {
  hero: HeroSection;
};

const Hero = ({ hero }: HeroProps) => {
  return (
    <div className="scroll-mt-24 pb-20 pt-20 md:pt-24" id="home">
      <div>
        <Spotlight className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen" fill="white" />
        <Spotlight className="top-10 left-full h-[80vh] w-[50vw]" fill="purple" />
        <Spotlight className="top-28 left-40 h-[80vh] w-[50vw]" fill="blue" />
        <Spotlight className="top-24 left-32 h-[80vh] w-[50vw]" fill="cyan" />
      </div>
      <div className="absolute left-0 top-0 flex h-screen w-full items-center justify-center bg-page-dots">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-page [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:[mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      </div>
      <div className="relative z-10 my-16 flex justify-center md:my-20">
        <div className="flex w-full max-w-6xl flex-col items-center px-2">
          <HeroIntro hero={hero} />
        </div>
      </div>
    </div>
  );
};

export default Hero;
