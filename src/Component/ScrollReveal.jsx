import React from "react";
import { motion } from "framer-motion";

export const SCROLL_EASE = [0.22, 1, 0.36, 1];

export const bidirectionalViewport = {
  once: false,
  amount: "some",
  margin: "0px",
};

/**
 * Returns Framer Motion props for smooth bidirectional left/right slide-in animations
 * as cards/sections enter from top or bottom while scrolling.
 */
export function slideMotionProps(indexOrDirection = 0, delay = 0, distance = 32) {
  const dir =
    typeof indexOrDirection === "string"
      ? indexOrDirection
      : indexOrDirection % 2 === 0
        ? "left"
        : "right";

  const xOffset = dir === "left" ? -distance : dir === "right" ? distance : 0;

  return {
    initial: { opacity: 0, x: xOffset },
    whileInView: { opacity: 1, x: 0 },
    viewport: bidirectionalViewport,
    style: { willChange: "transform, opacity" },
    transition: {
      duration: 0.55,
      delay: Math.min(delay, 0.08),
      ease: SCROLL_EASE,
    },
  };
}

export default function ScrollReveal({
  children,
  direction = "left",
  index,
  delay = 0,
  duration = 0.55,
  distance = 32,
  className = "",
  as = "div",
  style,
}) {
  const resolvedDir =
    index !== undefined
      ? index % 2 === 0
        ? "left"
        : "right"
      : direction;

  const xOffset =
    resolvedDir === "left"
      ? -distance
      : resolvedDir === "right"
        ? distance
        : 0;

  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      data-scroll-reveal="true"
      initial={{ opacity: 0, x: xOffset }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={bidirectionalViewport}
      transition={{
        duration,
        delay: Math.min(delay, 0.08),
        ease: SCROLL_EASE,
      }}
      style={{ willChange: "transform, opacity", ...style }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
