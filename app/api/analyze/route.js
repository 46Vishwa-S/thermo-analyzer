import { NextResponse } from "next/server";
import { ValidationError } from "@utils/validation";
import {
  computeIsothermal,
  computeAdiabatic,
  computePolytropic,
  computeIsobaric,
  computeIsochoric
} from "@modules/idealGas";
import { ottoCycle, rankineCycle, dieselCycle, braytonCycle } from "@modules/cycles";
import { lmtdMethod, epsilonNTU } from "@modules/heatExchanger";
import { vaporCompressionCycle } from "@modules/refrigeration";
import {
  compositeWallConduction,
  conductionHeatFlux,
  convection,
  radiation
} from "@modules/heatTransfer";

export async function POST(request) {
  try {
    const body = await request.json();
    const { category, subtype, payload } = body;
    let result = {};

    switch (category) {
      case "idealGas":
        switch (subtype) {
          case "isothermal":
            result = computeIsothermal(payload);
            break;
          case "adiabatic":
            result = computeAdiabatic(payload);
            break;
          case "polytropic":
            result = computePolytropic(payload);
            break;
          case "isobaric":
            result = computeIsobaric(payload);
            break;
          case "isochoric":
            result = computeIsochoric(payload);
            break;
          default:
            throw new ValidationError("Unknown ideal gas process", "UNKNOWN_SUBTYPE");
        }
        break;
      case "cycle":
        switch (subtype) {
          case "otto":
            result = ottoCycle(payload);
            break;
          case "rankine":
            result = rankineCycle(payload);
            break;
          case "diesel":
            result = dieselCycle(payload);
            break;
          case "brayton":
            result = braytonCycle(payload);
            break;
          default:
            throw new ValidationError("Unknown thermodynamic cycle", "UNKNOWN_SUBTYPE");
        }
        break;
      case "heatExchanger":
        if (subtype === "lmtd") {
          result = lmtdMethod(payload);
        } else if (subtype === "epsilonNtu") {
          result = epsilonNTU(payload);
        } else {
          throw new ValidationError("Unknown heat exchanger method", "UNKNOWN_SUBTYPE");
        }
        break;
      case "refrigeration":
        result = vaporCompressionCycle(payload);
        break;
      case "heatTransfer":
        if (subtype === "conduction") {
          const { layers, T_hot, T_cold } = payload;
          const { Rtot } = compositeWallConduction({ layers });
          const { q } = conductionHeatFlux({ T_hot, T_cold, Rtot });
          result = { Rtot, q };
        } else if (subtype === "convection") {
          result = convection(payload);
        } else if (subtype === "radiation") {
          result = radiation(payload);
        } else {
          throw new ValidationError("Unknown heat transfer mode", "UNKNOWN_SUBTYPE");
        }
        break;
      default:
        throw new ValidationError("Unknown analysis category", "UNKNOWN_CATEGORY");
    }

    return NextResponse.json({ ok: true, result });
  } catch (error) {
    if (error instanceof ValidationError) {
      return NextResponse.json(
        {
          ok: false,
          error: error.message,
          code: error.code
        },
        { status: 400 }
      );
    }

    console.error("Unexpected analysis error", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unexpected server error while performing analysis. Please verify inputs and try again."
      },
      { status: 500 }
    );
  }
}

