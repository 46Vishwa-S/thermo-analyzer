"use client";

export default function PerformanceBadge({ label, color }) {
  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-slate-950 ${color}`}
    >
      <span className="h-2 w-2 rounded-full bg-slate-950" />
      {label}
    </span>
  );
}

