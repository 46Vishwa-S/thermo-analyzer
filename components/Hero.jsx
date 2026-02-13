"use client";

import { motion } from "framer-motion";
import ColorBends from "./ColorBends";

const heroCards = [
  {
    title: "Thermodynamic Cycles",
    subtitle: "Otto, Diesel, Brayton, Rankine",
    badge: "Cycles Lab",
    accent: "from-sky-400 to-emerald-300"
  },
  {
    title: "Heat Exchangers",
    subtitle: "LMTD & ε-NTU performance",
    badge: "Process Cooling",
    accent: "from-amber-300 to-rose-400"
  },
  {
    title: "Refrigeration & Heat Transfer",
    subtitle: "Vapor compression & conduction",
    badge: "Thermal Design",
    accent: "from-indigo-300 to-sky-400"
  }
];

export default function Hero() {
  return (
    <motion.section
      className="relative overflow-hidden rounded-3xl border border-orange-100 bg-white/90 backdrop-blur-xl shadow-xl px-6 py-8 lg:px-10 lg:py-10 mb-6"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <ColorBends
        colors={["#f97316", "#fb7185", "#818cf8"]}
        rotation={0}
        speed={0.2}
        scale={1}
        frequency={1}
        warpStrength={1}
        mouseInfluence={1}
        parallax={0.5}
        noise={0.1}
        transparent
      />

      <div className="relative z-10 flex flex-col lg:flex-row gap-8 lg:items-center">
        <motion.div
          className="flex-1 space-y-4"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-600 ring-1 ring-orange-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Industrial-grade thermodynamic analysis
          </p>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900">
            Advanced Thermodynamic Cycle Analyzer{" "}
            <span className="block text-orange-500">& Heat System Calculator</span>
          </h1>
          <p className="max-w-xl text-sm md:text-base text-slate-600">
            Design and evaluate cycles, heat exchangers, refrigeration systems and complex
            heat transfer networks with real-time validation, rich graphs and engineering
            summaries.
          </p>
        </motion.div>

        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        >
          <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
            {heroCards.map((card) => (
              <motion.article
                key={card.title}
                className="min-w-[220px] max-w-[260px] snap-center rounded-3xl bg-white border border-orange-100 shadow-md p-4 flex flex-col justify-between hover:translate-y-1 hover:border-orange-300 transition-transform duration-200"
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
              >
                <div className="mb-4">
                  <span className="inline-flex items-center rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-medium text-orange-600 ring-1 ring-orange-200 mb-3">
                    {card.badge}
                  </span>
                  <h3 className="text-sm font-semibold text-slate-900 mb-1">{card.title}</h3>
                  <p className="text-xs text-slate-500">{card.subtitle}</p>
                </div>
                <div
                  className={`h-1.5 w-full rounded-full bg-gradient-to-r ${card.accent} shadow-[0_0_25px_rgba(56,189,248,0.5)]`}
                />
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

