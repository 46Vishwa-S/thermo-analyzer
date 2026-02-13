import { assert } from "@utils/validation";

// Simplified vapor compression model using idealized enthalpy differences.

export function vaporCompressionCycle({
  Te, // evaporator temperature K
  Tc, // condenser temperature K
  h1,
  h2,
  h3,
  h4,
  eta_comp
}) {
  assert(Te < Tc, "Evaporator temperature must be < condenser temperature", "TEMP_ORDER");
  const q_in = h1 - h4;
  const w_in = (h2 - h1) / eta_comp;
  const q_out = h2 - h3;
  const COP = q_in / w_in;
  return { COP, w_in, q_in, q_out };
}

