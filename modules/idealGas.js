import { assert, ensureGamma, ensureKelvin } from "@utils/validation";

// Ideal gas process relations (per unit mass) with constant R and gamma.

export function computeIsothermal({ P1, V1, V2, R, T1 }) {
  const T1K = T1;
  ensureKelvin(T1K, "Initial temperature");
  assert(V2 > 0, "Final volume must be > 0", "INVALID_VOLUME");
  const P2 = (P1 * V1) / V2;
  const W = P1 * V1 * Math.log(V2 / V1); // J
  const Q = W; // isothermal, ΔU = 0
  const deltaS = Q / T1K;
  return { P2, T2: T1K, W, Q, deltaS };
}

export function computeAdiabatic({ P1, V1, V2, R, gamma, T1 }) {
  ensureGamma(gamma);
  const T1K = T1;
  ensureKelvin(T1K, "Initial temperature");
  assert(V2 > 0, "Final volume must be > 0", "INVALID_VOLUME");
  const T2 = T1K * Math.pow(V1 / V2, gamma - 1);
  const P2 = (P1 * T2 * V1) / (T1K * V2);
  const cv = R / (gamma - 1);
  const W = (P1 * V1 - P2 * V2) / (gamma - 1);
  const Q = 0;
  const deltaS = 0;
  const deltaU = cv * (T2 - T1K);
  return { P2, T2, W, Q, deltaS, deltaU };
}

export function computePolytropic({ P1, V1, V2, n, R, T1 }) {
  const T1K = T1;
  ensureKelvin(T1K, "Initial temperature");
  assert(V2 > 0, "Final volume must be > 0", "INVALID_VOLUME");
  assert(n !== 1, "Polytropic index n must not be 1 for this relation", "INVALID_N");
  const P2 = P1 * Math.pow(V1 / V2, n);
  const T2 = (P2 * V2 * T1K) / (P1 * V1);
  const W = (P2 * V2 - P1 * V1) / (1 - n);
  const Q = W + (R / (1 - n)) * (T2 - T1K);
  return { P2, T2, W, Q };
}

export function computeIsobaric({ P1, V1, V2, R, gamma, T1 }) {
  ensureGamma(gamma);
  const T1K = T1;
  ensureKelvin(T1K, "Initial temperature");
  const cp = (gamma * R) / (gamma - 1);
  const T2 = (P1 * V2) / R;
  const W = P1 * (V2 - V1);
  const Q = cp * (T2 - T1K);
  const deltaS = cp * Math.log(T2 / T1K);
  return { P2: P1, T2, W, Q, deltaS };
}

export function computeIsochoric({ P1, T1, T2, R, gamma, V1 }) {
  ensureGamma(gamma);
  const T1K = T1;
  const T2K = T2;
  ensureKelvin(T1K, "Initial temperature");
  ensureKelvin(T2K, "Final temperature");
  const P2 = (P1 * T2K) / T1K;
  const cv = R / (gamma - 1);
  const W = 0;
  const Q = cv * (T2K - T1K);
  const deltaS = cv * Math.log(T2K / T1K);
  return { P2, T2: T2K, W, Q, deltaS };
}

