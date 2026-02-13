export function efficiencyStatus(efficiency) {
  if (efficiency === null || efficiency === undefined || Number.isNaN(efficiency)) {
    return { label: "N/A", color: "bg-slate-300" };
  }
  if (efficiency > 0.45) return { label: "High efficiency", color: "bg-emerald-400" };
  if (efficiency >= 0.3) return { label: "Moderate efficiency", color: "bg-amber-300" };
  return { label: "Low / unsafe efficiency", color: "bg-rose-300" };
}

export function copStatus(cop) {
  if (cop === null || cop === undefined || Number.isNaN(cop)) {
    return { label: "N/A", color: "bg-slate-300" };
  }
  if (cop > 4) return { label: "High COP", color: "bg-emerald-400" };
  if (cop >= 2.5) return { label: "Moderate COP", color: "bg-amber-300" };
  return { label: "Low COP / inefficient", color: "bg-rose-300" };
}

