"use client";

import { useState, useEffect } from "react";

export default function TopBar() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <header className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <div className="h-8 w-8 rounded-2xl bg-gradient-to-br from-orange-400 to-pink-400 flex items-center justify-center text-xs font-bold text-white shadow-lg shadow-orange-300/60">
          Δ
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-500">
            ThermoLab
          </p>
          <p className="text-[11px] text-slate-500">
            Industrial thermodynamic cycle & heat system studio
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={() => setDark((d) => !d)}
          className="inline-flex items-center gap-1 rounded-2xl bg-white/80 border border-orange-100 px-3 py-1.5 text-[11px] text-slate-700 hover:bg-orange-50"
        >
          <span className="h-2 w-2 rounded-full bg-orange-400" />
          {dark ? "Dark mode" : "Light mode"}
        </button>
      </div>
    </header>
  );
}

