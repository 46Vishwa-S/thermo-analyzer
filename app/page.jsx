"use client";

import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import Sidebar from "@components/Sidebar";
import Hero from "@components/Hero";
import Wizard from "@components/Wizard";
import TopBar from "@components/TopBar";

export default function HomePage() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [0, 1], [8, -8]);
  const rotateY = useTransform(mouseX, [0, 1], [-8, 8]);

  useEffect(() => {
    const handleMove = (e) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set(e.clientX / innerWidth);
      mouseY.set(e.clientY / innerHeight);
    };
    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, [mouseX, mouseY]);

  return (
    <main className="relative min-h-screen text-slate-900">
      <motion.div
        className="fixed inset-0 bg-gradient-to-br from-[#fff7f0] via-[#fff2e5] to-[#f3f0ff]"
        style={{
          rotateX,
          rotateY,
          transformPerspective: 1200
        }}
      />
      <div className="pointer-events-none fixed inset-0 opacity-60 bg-[radial-gradient(circle_at_0%_0%,rgba(251,146,60,0.18),transparent_55%),radial-gradient(circle_at_100%_100%,rgba(129,140,248,0.16),transparent_55%)]" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-6 md:py-8">
        <TopBar />
        <Hero />
        <div className="flex mt-4">
          <SidebarWrapper />
        </div>
      </div>
    </main>
  );
}

function SidebarWrapper() {
  const [currentSection, setCurrentSection] = useState("Ideal Gas Processes");

  return (
    <>
      <Sidebar current={currentSection} onSelect={setCurrentSection} />
      <div className="flex-1">
        <Wizard />
      </div>
    </>
  );
}

