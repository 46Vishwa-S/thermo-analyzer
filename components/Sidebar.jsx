"use client";

const sections = [
  "Ideal Gas Processes",
  "Thermodynamic Cycles",
  "Heat Exchangers",
  "Refrigeration Systems",
  "Heat Transfer"
];

export default function Sidebar({ current, onSelect }) {
  return (
    <aside className="hidden md:flex flex-col w-64 glass-panel rounded-3xl p-4 mr-4 space-y-2">
      <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
        Modules
      </h2>
      <nav className="mt-3 space-y-1">
        {sections.map((label) => (
          <button
            key={label}
            onClick={() => onSelect(label)}
            className={`w-full text-left px-3 py-2 rounded-2xl text-sm transition-colors ${
              current === label
                ? "bg-orange-500 text-white shadow-md"
                : "hover:bg-orange-50 text-slate-700"
            }`}
          >
            {label}
          </button>
        ))}
      </nav>
    </aside>
  );
}

