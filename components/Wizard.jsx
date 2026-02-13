"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import jsPDF from "jspdf";
import { formatNumber } from "@utils/unitConversion";
import { efficiencyStatus, copStatus } from "@services/performanceIndicator";
import PerformanceBadge from "./PerformanceBadge";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend);

const sectionOptions = [
  { id: "idealGas", label: "Ideal Gas Processes" },
  { id: "cycle", label: "Thermodynamic Cycles" },
  { id: "heatExchanger", label: "Heat Exchangers" },
  { id: "refrigeration", label: "Refrigeration Systems" },
  { id: "heatTransfer", label: "Heat Transfer" }
];

export default function Wizard() {
  const [section, setSection] = useState("idealGas");
  const [step, setStep] = useState(1);
  const [subtype, setSubtype] = useState("isothermal");
  const [payload, setPayload] = useState({});
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setPayload((prev) => ({ ...prev, [field]: value === "" ? "" : Number(value) }));
  };

  const resetFlow = (nextSection) => {
    setSection(nextSection);
    setSubtype(
      nextSection === "idealGas"
        ? "isothermal"
        : nextSection === "cycle"
        ? "otto"
        : nextSection === "heatExchanger"
        ? "lmtd"
        : nextSection === "refrigeration"
        ? "vcc"
        : "conduction"
    );
    setPayload({});
    setResult(null);
    setError("");
    setStep(1);
  };

  const handleAnalyze = async () => {
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category: section, subtype, payload })
      });
      const data = await response.json();
      if (!data.ok) {
        throw new Error(data.error || "Analysis failed");
      }
      setResult(data.result);
      setStep(3);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const efficiency =
    section === "cycle" && result && typeof result.eta === "number" ? result.eta : null;
  const performance =
    section === "refrigeration" && result && typeof result.COP === "number"
      ? copStatus(result.COP)
      : efficiencyStatus(efficiency);

  const handleCopy = () => {
    if (!result) return;
    const text = JSON.stringify({ section, subtype, payload, result }, null, 2);
    navigator.clipboard.writeText(text).catch(() => {});
  };

  const handleExportCSV = () => {
    if (!result) return;
    const headers = ["key", "value"];
    const rows = Object.entries(result).map(([k, v]) => [k, formatNumber(v)]);
    const csvLines = [headers.join(","), ...rows.map((r) => r.join(","))];
    const blob = new Blob([csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "thermo-analysis.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportPDF = () => {
    if (!result) return;
    const doc = new jsPDF();
    doc.setFontSize(12);
    doc.text("Advanced Thermodynamic Cycle Analyzer", 14, 16);
    doc.setFontSize(10);
    doc.text(`Section: ${section}`, 14, 24);
    doc.text(`Subtype: ${subtype}`, 14, 30);
    doc.text("Inputs:", 14, 40);
    let y = 46;
    Object.entries(payload).forEach(([k, v]) => {
      doc.text(`${k}: ${v}`, 18, y);
      y += 6;
    });
    y += 4;
    doc.text("Results:", 14, y);
    y += 6;
    Object.entries(result).forEach(([k, v]) => {
      doc.text(`${k}: ${formatNumber(v)}`, 18, y);
      y += 6;
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
    });
    doc.save("thermo-analysis.pdf");
  };

  const renderChart = () => {
    if (!result || section !== "cycle") return null;
    const ts = [result.T1, result.T2, result.T3, result.T4].filter(Boolean);
    const labels = ts.map((_, i) => `State ${i + 1}`);
    return (
      <Line
        data={{
          labels,
          datasets: [
            {
              label: "Temperature profile (K)",
              data: ts,
              borderColor: "#38bdf8",
              backgroundColor: "rgba(56,189,248,0.3)",
              tension: 0.3
            }
          ]
        }}
        options={{
          responsive: true,
          plugins: {
            legend: {
              display: true,
              labels: { color: "#e5e7eb" }
            }
          },
          scales: {
            x: {
              ticks: { color: "#9ca3af" },
              grid: { color: "rgba(148,163,184,0.25)" }
            },
            y: {
              ticks: { color: "#9ca3af" },
              grid: { color: "rgba(148,163,184,0.25)" }
            }
          }
        }}
      />
    );
  };

  const renderInputs = () => {
    if (section === "idealGas") {
      return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <InputField label="P1 (Pa)" value={payload.P1} onChange={handleChange("P1")} />
          <InputField label="T1 (K)" value={payload.T1} onChange={handleChange("T1")} />
          <InputField label="V1 (m³)" value={payload.V1} onChange={handleChange("V1")} />
          {["isothermal", "adiabatic", "polytropic", "isobaric"].includes(subtype) && (
            <InputField label="V2 (m³)" value={payload.V2} onChange={handleChange("V2")} />
          )}
          {subtype === "isochoric" && (
            <InputField label="T2 (K)" value={payload.T2} onChange={handleChange("T2")} />
          )}
          <InputField
            label="γ (specific heat ratio)"
            value={payload.gamma}
            onChange={handleChange("gamma")}
          />
          <InputField label="R (J/kg·K)" value={payload.R} onChange={handleChange("R")} />
          {subtype === "polytropic" && (
            <InputField
              label="n (polytropic index)"
              value={payload.n}
              onChange={handleChange("n")}
            />
          )}
        </div>
      );
    }

    if (section === "cycle") {
      return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <InputField label="T1 (K)" value={payload.T1} onChange={handleChange("T1")} />
          <InputField label="P1 (Pa)" value={payload.P1} onChange={handleChange("P1")} />
          {["otto", "diesel"].includes(subtype) && (
            <InputField
              label="Compression ratio r"
              value={payload.r}
              onChange={handleChange("r")}
            />
          )}
          {subtype === "diesel" && (
            <InputField
              label="Cutoff ratio rc"
              value={payload.rc}
              onChange={handleChange("rc")}
            />
          )}
          {subtype === "brayton" && (
            <>
              <InputField
                label="Pressure ratio rp"
                value={payload.rp}
                onChange={handleChange("rp")}
              />
              <InputField
                label="Turbine inlet temp (K)"
                value={payload.T_turbine_inlet}
                onChange={handleChange("T_turbine_inlet")}
              />
            </>
          )}
          {["otto", "diesel", "brayton"].includes(subtype) && (
            <InputField
              label="γ (specific heat ratio)"
              value={payload.gamma}
              onChange={handleChange("gamma")}
            />
          )}
          {subtype === "rankine" && (
            <>
              <InputField label="h1 (kJ/kg)" value={payload.h1} onChange={handleChange("h1")} />
              <InputField label="h2 (kJ/kg)" value={payload.h2} onChange={handleChange("h2")} />
              <InputField label="h3 (kJ/kg)" value={payload.h3} onChange={handleChange("h3")} />
              <InputField label="h4 (kJ/kg)" value={payload.h4} onChange={handleChange("h4")} />
              <InputField
                label="ṁ (kg/s)"
                value={payload.mDot}
                onChange={handleChange("mDot")}
              />
            </>
          )}
        </div>
      );
    }

    if (section === "heatExchanger") {
      if (subtype === "lmtd") {
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <InputField
              label="Tₕ,in (K)"
              value={payload.Th_in}
              onChange={handleChange("Th_in")}
            />
            <InputField
              label="Tₕ,out (K)"
              value={payload.Th_out}
              onChange={handleChange("Th_out")}
            />
            <InputField
              label="Tc,in (K)"
              value={payload.Tc_in}
              onChange={handleChange("Tc_in")}
            />
            <InputField
              label="Tc,out (K)"
              value={payload.Tc_out}
              onChange={handleChange("Tc_out")}
            />
            <InputField label="U (W/m²K)" value={payload.U} onChange={handleChange("U")} />
            <InputField label="A (m²)" value={payload.A} onChange={handleChange("A")} />
          </div>
        );
      }
      if (subtype === "epsilonNtu") {
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <InputField
              label="Cmin (kW/K)"
              value={payload.Cmin}
              onChange={handleChange("Cmin")}
            />
            <InputField
              label="Cmax (kW/K)"
              value={payload.Cmax}
              onChange={handleChange("Cmax")}
            />
            <InputField label="NTU" value={payload.NTU} onChange={handleChange("NTU")} />
          </div>
        );
      }
    }

    if (section === "refrigeration") {
      return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <InputField label="Te (K)" value={payload.Te} onChange={handleChange("Te")} />
          <InputField label="Tc (K)" value={payload.Tc} onChange={handleChange("Tc")} />
          <InputField label="h1 (kJ/kg)" value={payload.h1} onChange={handleChange("h1")} />
          <InputField label="h2 (kJ/kg)" value={payload.h2} onChange={handleChange("h2")} />
          <InputField label="h3 (kJ/kg)" value={payload.h3} onChange={handleChange("h3")} />
          <InputField label="h4 (kJ/kg)" value={payload.h4} onChange={handleChange("h4")} />
          <InputField
            label="Compressor efficiency ηc"
            value={payload.eta_comp}
            onChange={handleChange("eta_comp")}
          />
        </div>
      );
    }

    if (section === "heatTransfer") {
      if (subtype === "conduction") {
        return (
          <p className="text-sm text-slate-300">
            For brevity, conduction here expects a predefined composite wall in the backend. You
            can extend the layer editor to accept arbitrary walls.
          </p>
        );
      }
      if (subtype === "convection") {
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <InputField label="h (W/m²K)" value={payload.h} onChange={handleChange("h")} />
            <InputField label="A (m²)" value={payload.A} onChange={handleChange("A")} />
            <InputField
              label="Tsurface (K)"
              value={payload.T_surface}
              onChange={handleChange("T_surface")}
            />
            <InputField
              label="Tfluid (K)"
              value={payload.T_fluid}
              onChange={handleChange("T_fluid")}
            />
          </div>
        );
      }
      if (subtype === "radiation") {
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <InputField
              label="ε (emissivity)"
              value={payload.epsilon}
              onChange={handleChange("epsilon")}
            />
            <InputField label="A (m²)" value={payload.A} onChange={handleChange("A")} />
            <InputField
              label="Tsurface (K)"
              value={payload.T_surface}
              onChange={handleChange("T_surface")}
            />
            <InputField
              label="Tsurround (K)"
              value={payload.T_surround}
              onChange={handleChange("T_surround")}
            />
          </div>
        );
      }
    }

    return null;
  };

  const renderResults = () => {
    if (!result) return null;
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        {Object.entries(result).map(([key, value]) => (
          <div key={key} className="flex justify-between border-b border-slate-700/60 pb-1">
            <span className="text-slate-300">{key}</span>
            <span className="font-mono text-sky-100">{formatNumber(value)}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <motion.section
      className="glass-panel rounded-3xl p-4 md:p-6 flex flex-col gap-4"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
        <div className="space-y-1">
          <h2 className="text-base md:text-lg font-semibold text-slate-900">
            Multi-step thermodynamic wizard
          </h2>
          <p className="text-xs md:text-sm text-slate-500">
            Guided inputs with inline thermodynamic checks and color-coded performance
            indicators.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-500">Section</label>
          <select
            value={section}
            onChange={(e) => resetFlow(e.target.value)}
            className="rounded-2xl bg-white border border-orange-100 text-xs px-2 py-1 text-slate-700"
          >
            {sectionOptions.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
          <select
            value={subtype}
            onChange={(e) => {
              setSubtype(e.target.value);
              setResult(null);
              setError("");
              setStep(2);
            }}
            className="rounded-2xl bg-white border border-orange-100 text-xs px-2 py-1 text-slate-700"
          >
            {section === "idealGas" && (
              <>
                <option value="isothermal">Isothermal</option>
                <option value="adiabatic">Adiabatic</option>
                <option value="polytropic">Polytropic</option>
                <option value="isobaric">Isobaric</option>
                <option value="isochoric">Isochoric</option>
              </>
            )}
            {section === "cycle" && (
              <>
                <option value="otto">Otto</option>
                <option value="rankine">Rankine</option>
                <option value="diesel">Diesel</option>
                <option value="brayton">Brayton</option>
              </>
            )}
            {section === "heatExchanger" && (
              <>
                <option value="lmtd">LMTD</option>
                <option value="epsilonNtu">ε-NTU</option>
              </>
            )}
            {section === "refrigeration" && <option value="vcc">Vapor compression</option>}
            {section === "heatTransfer" && (
              <>
                <option value="conduction">Conduction</option>
                <option value="convection">Convection</option>
                <option value="radiation">Radiation</option>
              </>
            )}
          </select>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 text-xs text-slate-500">
          <span
            className={`inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-600 ${
              step >= 1 ? "bg-orange-500 text-white" : "bg-orange-100 text-orange-400"
            }`}
          >
            1
          </span>
          <span>Define scenario</span>
        </div>
        <div className="h-px flex-1 bg-gradient-to-r from-orange-400/70 to-purple-300/70" />
        <div className="flex items-center gap-1 text-xs text-slate-500">
          <span
            className={`inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-600 ${
              step >= 2 ? "bg-orange-500 text-white" : "bg-orange-100 text-orange-400"
            }`}
          >
            2
          </span>
          <span>Enter inputs</span>
        </div>
        <div className="h-px flex-1 bg-gradient-to-r from-orange-400/70 to-purple-300/70" />
        <div className="flex items-center gap-1 text-xs text-slate-500">
          <span
            className={`inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-600 ${
              step >= 3 ? "bg-orange-500 text-white" : "bg-orange-100 text-orange-400"
            }`}
          >
            3
          </span>
          <span>Review & export</span>
        </div>
      </div>

      <motion.div
        className="rounded-2xl bg-white border border-orange-100 p-4 space-y-4"
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
            {error}
          </div>
        )}
        {renderInputs()}

        <div className="flex items-center justify-between pt-2">
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-2xl bg-sky-500 px-4 py-2 text-xs md:text-sm font-medium text-slate-950 shadow-lg shadow-sky-500/30 hover:bg-sky-400 disabled:opacity-60"
          >
            {loading ? "Running analysis…" : "Run analysis"}
          </button>
          {result && (
            <div className="flex items-center gap-2">
              <PerformanceBadge label={performance.label} color={performance.color} />
              <button
                onClick={handleCopy}
                className="text-[11px] rounded-full border border-slate-200 px-3 py-1 text-slate-600 hover:bg-slate-50"
              >
                Copy
              </button>
              <button
                onClick={handleExportCSV}
                className="text-[11px] rounded-full border border-slate-200 px-3 py-1 text-slate-600 hover:bg-slate-50"
              >
                CSV
              </button>
              <button
                onClick={handleExportPDF}
                className="text-[11px] rounded-full border border-slate-200 px-3 py-1 text-slate-600 hover:bg-slate-50"
              >
                PDF
              </button>
            </div>
          )}
        </div>
      </motion.div>

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <motion.div
            className="rounded-2xl bg-white border border-slate-100 p-4 space-y-3"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              State table
            </h3>
            {renderResults()}
          </motion.div>
          <motion.div
            className="rounded-2xl bg-white border border-slate-100 p-4 space-y-3"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.05 }}
          >
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Graph view
            </h3>
            <div className="h-64">{renderChart()}</div>
          </motion.div>
        </div>
      )}
    </motion.section>
  );
}

function InputField({ label, value, onChange }) {
  return (
    <label className="flex flex-col gap-1 text-xs">
      <span className="text-slate-600">{label}</span>
      <input
        type="number"
        value={value ?? ""}
        onChange={onChange}
        className="rounded-xl bg-white border border-slate-200 px-3 py-1.5 text-xs text-slate-800 outline-none focus:ring-1 focus:ring-orange-300"
      />
    </label>
  );
}

