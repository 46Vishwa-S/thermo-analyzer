import { assert, ensureCompressionRatio, ensureGamma, ensureKelvin } from "@utils/validation";

// Simplified air-standard cycle analysis.

export function ottoCycle({ T1, P1, r, gamma }) {
  ensureGamma(gamma);
  ensureCompressionRatio(r);
  const T1K = T1;
  ensureKelvin(T1K, "T1");
  const T2 = T1K * Math.pow(r, gamma - 1);
  const T3 = 2 * T2; // simplified heat addition
  const T4 = T3 * Math.pow(1 / r, gamma - 1);
  const eta = 1 - 1 / Math.pow(r, gamma - 1);
  const W_net = eta * (T3 - T2);
  const mep = W_net / (1 - 1 / r);
  return { T1: T1K, T2, T3, T4, eta, W_net, mep };
}

export function dieselCycle({ T1, P1, r, rc, gamma }) {
  ensureGamma(gamma);
  ensureCompressionRatio(r);
  assert(rc > 1, "Cutoff ratio must be > 1", "INVALID_CUTOFF_RATIO");
  const T1K = T1;
  ensureKelvin(T1K, "T1");
  const T2 = T1K * Math.pow(r, gamma - 1);
  const T3 = T2 * rc;
  const T4 = T3 * Math.pow((rc / r), gamma - 1);
  const eta = 1 - (1 / (gamma * (rc - 1))) * ((Math.pow(rc, gamma) - 1) / (Math.pow(r, gamma - 1)));
  const W_net = eta * (T3 - T2);
  return { T1: T1K, T2, T3, T4, eta, rc, W_net };
}

export function braytonCycle({ T1, P1, rp, gamma, T_turbine_inlet }) {
  ensureGamma(gamma);
  assert(rp > 1, "Pressure ratio must be > 1", "INVALID_PRESSURE_RATIO");
  const T1K = T1;
  ensureKelvin(T1K, "T1");
  const T2 = T1K * Math.pow(rp, (gamma - 1) / gamma);
  const T3 = T_turbine_inlet;
  const T4 = T3 * Math.pow(1 / rp, (gamma - 1) / gamma);
  const eta = 1 - 1 / Math.pow(rp, (gamma - 1) / gamma);
  const W_net = (T3 - T4) - (T2 - T1K);
  return { T1: T1K, T2, T3, T4, eta, rp, W_net };
}

export function rankineCycle({ h1, h2, h3, h4, mDot }) {
  // h's in kJ/kg, mDot in kg/s
  assert(mDot > 0, "Mass flow rate must be > 0", "INVALID_MASS_FLOW");
  const wt = h3 - h4;
  const wp = h2 - h1;
  const wNet = wt - wp;
  const qin = h3 - h2;
  const eta = wNet / qin;
  const power = wNet * mDot;
  return { wt, wp, wNet, qin, eta, power };
}

