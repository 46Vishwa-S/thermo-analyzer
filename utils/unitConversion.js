// All internal calculations are in SI units.

export const UnitSystem = {
  SI: "SI",
  IMPERIAL: "IMPERIAL"
};

export function celsiusToKelvin(Tc) {
  return Tc + 273.15;
}

export function fahrenheitToKelvin(Tf) {
  return ((Tf - 32) * 5) / 9 + 273.15;
}

export function kelvinToCelsius(Tk) {
  return Tk - 273.15;
}

export function kelvinToFahrenheit(Tk) {
  return ((Tk - 273.15) * 9) / 5 + 32;
}

export function kPaToPa(p) {
  return p * 1000;
}

export function barToPa(p) {
  return p * 1e5;
}

export function psiToPa(p) {
  return p * 6894.75729;
}

export function PaToKPa(p) {
  return p / 1000;
}

export function PaToBar(p) {
  return p / 1e5;
}

export function PaToPsi(p) {
  return p / 6894.75729;
}

export function kJToJ(e) {
  return e * 1000;
}

export function BTUToJ(e) {
  return e * 1055.06;
}

export function JToKJ(e) {
  return e / 1000;
}

export function JToBTU(e) {
  return e / 1055.06;
}

export function kWToW(p) {
  return p * 1000;
}

export function HPToW(p) {
  return p * 745.7;
}

export function WToKW(p) {
  return p / 1000;
}

export function WToHP(p) {
  return p / 745.7;
}

// Heat flux
export function Wm2ToBTU_hr_ft2(q) {
  return q * 0.316998;
}

export function BTU_hr_ft2_ToWm2(q) {
  return q / 0.316998;
}

export function formatNumber(value, digits = 4) {
  if (value === null || value === undefined || Number.isNaN(value)) return "";
  return Number.parseFloat(value).toFixed(digits);
}

