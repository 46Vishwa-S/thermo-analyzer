import { assert, ensurePositive } from "@utils/validation";

export function lmtdMethod({ Th_in, Th_out, Tc_in, Tc_out, U, A }) {
  const dT1 = Th_in - Tc_out;
  const dT2 = Th_out - Tc_in;
  assert(dT1 !== 0 && dT2 !== 0, "Temperature difference cannot be zero", "ZERO_DT");
  const lmtd = (dT1 - dT2) / Math.log(dT1 / dT2);
  const Q = U * A * lmtd;
  return { dT1, dT2, lmtd, Q };
}

export function epsilonNTU({ Cmin, Cmax, NTU, flowType }) {
  ensurePositive(Cmin, "Cmin");
  ensurePositive(Cmax, "Cmax");
  const Cr = Cmin / Cmax;
  let epsilon;
  if (flowType === "counter") {
    epsilon =
      (1 - Math.exp(-NTU * (1 - Cr))) /
      (1 - Cr * Math.exp(-NTU * (1 - Cr)));
  } else {
    // parallel
    epsilon = (1 - Math.exp(-NTU * (1 + Cr))) / (1 + Cr);
  }
  const Qmax = Cmin;
  const Q = epsilon * Qmax;
  return { epsilon, NTU, Cr, Q };
}

