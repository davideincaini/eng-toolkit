import { useState } from "preact/hooks";
import { Chip, Chips } from "../components/ui";
import AreaCalc from "./calculators/AreaCalc";
import VolCalc from "./calculators/VolCalc";
import DensityCalc from "./calculators/DensityCalc";
import LaminateCalc from "./calculators/LaminateCalc";
import StressCalc from "./calculators/StressCalc";
import InertiaCalc from "./calculators/InertiaCalc";

const subs = [
  { id: "area", l: "⬜ Aree" },
  { id: "vol", l: "▣ Volumi" },
  { id: "rho", l: "⚖ Densità" },
  { id: "lam", l: "≡ Laminato" },
  { id: "sig", l: "◈ Stress" },
  { id: "ine", l: "⊕ Inerzia" },
];

export default function CalcTab() {
  const [sub, setSub] = useState("area");
  return (
    <div class="tab-content">
      <Chips>
        {subs.map(c => (
          <Chip key={c.id} active={sub === c.id} onClick={() => setSub(c.id)}>{c.l}</Chip>
        ))}
      </Chips>
      {sub === "area" && <AreaCalc />}
      {sub === "vol" && <VolCalc />}
      {sub === "rho" && <DensityCalc />}
      {sub === "lam" && <LaminateCalc />}
      {sub === "sig" && <StressCalc />}
      {sub === "ine" && <InertiaCalc />}
    </div>
  );
}
