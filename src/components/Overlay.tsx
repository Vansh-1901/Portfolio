"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import React from "react";

export default function Overlay() {
  const { scrollYProgress } = useScroll();

  const opacity1 = useTransform(scrollYProgress, [0, 0.05, 0.15, 0.2], [1, 1, 0, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  const opacity2 = useTransform(scrollYProgress, [0.25, 0.35, 0.5, 0.6], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.25, 0.6], [50, -50]);

  const opacity3 = useTransform(scrollYProgress, [0.65, 0.75, 0.85, 0.95], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.65, 0.95], [50, -50]);

  return (
    <div className="absolute inset-0 pointer-events-none">
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="sticky top-0 h-screen flex flex-col items-center justify-center p-6 text-center"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-white to-neutral-500 mb-4">
          Vansh Gupta
        </h1>
        <p className="text-xl md:text-2xl text-neutral-300 font-light tracking-wide">
          AI/ML Developer
        </p>
      </motion.div>

      <div className="h-[50vh]" />

      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="sticky top-0 h-screen flex flex-col items-center justify-center p-6 text-center"
      >
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white max-w-4xl drop-shadow-2xl">
          I build intelligent digital systems and intelligent AI solutions.
        </h2>
      </motion.div>

      <div className="h-[50vh]" />

      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="sticky top-0 h-screen flex flex-col items-center justify-center p-6 text-center"
      >
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-neutral-300 max-w-3xl drop-shadow-2xl mb-8">
          Explore my journey in AI, Software Engineering, and interactive web experiences.
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
      </motion.div>
    </div>
  );
}
