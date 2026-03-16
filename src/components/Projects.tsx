"use client";

import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "VOICE – AI Assistive Communication Device",
    description: "An AI-powered system translating sign language into speech in real-time. Built concept using motion sensors, ESP32, and AI gesture recognition. Designed as a wearable glove system connected to a mobile application with a focus on accessibility, multilingual support, and affordability.",
    tags: ["AI/ML", "IoT / ESP32", "Motion Sensors", "Mobile App"],
  },
  {
    id: 2,
    title: "Sky-Shield – AI Drone Swarm System",
    description: "An autonomous drone swarm system for border surveillance. Designed a leader election swarm control algorithm to ensure autonomous operation and resilience during signal loss.",
    tags: ["Python", "Swarm Robotics", "Algorithms", "AI"],
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
          Featured Work
        </h2>
        <p className="text-neutral-400 text-lg max-w-2xl">
          Highlighting innovative systems that bridge physical and digital boundaries using AI.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((proj, i) => (
          <motion.div
            key={proj.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -5 }}
            className="group relative rounded-2xl p-[1px] bg-gradient-to-b from-white/10 to-transparent overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out" />
            
            <div className="relative h-full flex flex-col bg-neutral-900/80 backdrop-blur-xl rounded-[15px] p-8 z-10 glass">
              <h3 className="text-2xl font-semibold mb-3 text-white transition-colors group-hover:text-blue-400">
                {proj.title}
              </h3>
              <p className="text-neutral-400 font-light mb-6 flex-grow leading-relaxed">
                {proj.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {proj.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-neutral-300">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
