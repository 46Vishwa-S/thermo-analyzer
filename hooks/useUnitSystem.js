import { useState } from "react";
import { UnitSystem } from "@utils/unitConversion";

export function useUnitSystem(initial = UnitSystem.SI) {
  const [unitSystem, setUnitSystem] = useState(initial);
  const toggleUnitSystem = () => {
    setUnitSystem((prev) => (prev === UnitSystem.SI ? UnitSystem.IMPERIAL : UnitSystem.SI));
  };
  return { unitSystem, toggleUnitSystem };
}

