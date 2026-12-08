"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  defaultTransition,
  fadeInVariants,
  fadeUpVariants,
  scaleInVariants,
  slideFromLeftVariants,
  slideFromRightVariants,
} from "@/lib/motion-presets";

type ScrollRevealVariant =
  | "fadeUp"
  | "fadeIn"
  | "scaleIn"
  | "slideLeft"
  | "slideRight";

const variantMap: Record<ScrollRevealVariant, Variants> = {
  fadeUp: fadeUpVariants,
  fadeIn: fadeInVariants,
  scaleIn: scaleInVariants,
  slideLeft: slideFromLeftVariants,
  slideRight: slideFromRightVariants,
};

type ScrollRevealProps = {
  children: React.ReactNode;
  className?: string;
  variant?: ScrollRevealVariant;
  delay?: number;
  as?: "div" | "section" | "article";
};

export function ScrollReveal({
  children,
  className,
  variant = "fadeUp",
  delay = 0,
  as = "div",
}: ScrollRevealProps) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as];
  const variants = variantMap[variant];

  if (reduceMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={variants}
      transition={defaultTransition(delay)}
    >
      {children}
    </Component>
  );
}
