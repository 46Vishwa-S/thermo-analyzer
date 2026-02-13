import { ensurePositive, ensureKelvin } from "@utils/validation";

export function compositeWallConduction({ layers }) {
  // layers: [{k, L, A}]
  let Rtot = 0;
  for (const layer of layers) {
    ensurePositive(layer.k, "Thermal conductivity k");
    ensurePositive(layer.L, "Thickness L");
    ensurePositive(layer.A, "Area A");
    Rtot += layer.L / (layer.k * layer.A);
  }
  return { Rtot };
}

export function conductionHeatFlux({ T_hot, T_cold, Rtot }) {
  ensureKelvin(T_hot, "Hot side temperature");
  ensureKelvin(T_cold, "Cold side temperature");
  const q = (T_hot - T_cold) / Rtot;
  return { q };
}

export function convection({ h, A, T_surface, T_fluid }) {
  ensurePositive(h, "Convection coefficient h");
  ensurePositive(A, "Area A");
  const Q = h * A * (T_surface - T_fluid);
  return { Q };
}

export function radiation({ epsilon, sigma, A, T_surface, T_surround }) {
  ensureKelvin(T_surface, "Surface temperature");
  ensureKelvin(T_surround, "Surrounding temperature");
  const Q = epsilon * sigma * A * (Math.pow(T_surface, 4) - Math.pow(T_surround, 4));
  return { Q };
}

