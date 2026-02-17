import { useState, useMemo } from "preact/hooks";
import { fmt } from "../../utils/convert";
import { MATS } from "../../data/materials";
import { Section, Row, FieldStack, Sel, SegControl, Res } from "../../components/ui";

const matOptions = [
  { value: "", label: "— Seleziona —" },
  ...Object.entries(MATS).map(([k, v]) => ({ value: k, label: `${v.label}  (${v.density} kg/m³)` })),
];

const dimUnitOptions = [
  { value: "mm", label: "mm" },
  { value: "cm", label: "cm" },
  { value: "m", label: "m" },
  { value: "in", label: "in" },
  { value: "ft", label: "ft" },
];

const toCm = { mm: 0.1, cm: 1, m: 100, in: 2.54, ft: 30.48 };

export default function DensityCalc() {
  const [mode, setMode] = useState("mass");
  const [volMode, setVolMode] = useState("dims");
  const [rho, setRho] = useState("1550");
  const [vol, setVol] = useState("1000");
  const [dimL, setDimL] = useState("500");
  const [dimW, setDimW] = useState("300");
  const [dimH, setDimH] = useState("2");
  const [dimUnit, setDimUnit] = useState("mm");
  const [mass, setMass] = useState("");
  const [pre, setPre] = useState("");

  const effectiveVol = useMemo(() => {
    if (volMode === "direct") return parseFloat(vol);
    const l = parseFloat(dimL), w = parseFloat(dimW), h = parseFloat(dimH);
    if (isNaN(l) || isNaN(w) || isNaN(h)) return NaN;
    const f = toCm[dimUnit] || 0.1;
    return l * w * h * f * f * f;
  }, [volMode, vol, dimL, dimW, dimH, dimUnit]);

  const dimVolDisplay = useMemo(() => {
    if (isNaN(effectiveVol)) return null;
    return { cm3: effectiveVol, mm3: effectiveVol * 1e3, L: effectiveVol / 1e3 };
  }, [effectiveVol]);

  const res = useMemo(() => {
    const d = parseFloat(rho), m = parseFloat(mass), v = effectiveVol;
    if (mode === "mass") {
      if (isNaN(d) || isNaN(v)) return null;
      const kg = d * v * 1e-6;
      return { v: kg * 1000, u: "g", f: "m = ρ · V", x: [{ label: "kg", value: fmt(kg) }, { label: "lb", value: fmt(kg * 2.205) }] };
    }
    if (mode === "density") {
      if (isNaN(m) || isNaN(v) || v === 0) return null;
      const r = (m / 1000) / (v * 1e-6);
      return { v: r, u: "kg/m³", f: "ρ = m / V", x: [{ label: "g/cm³", value: fmt(r / 1000) }] };
    }
    if (mode === "volume") {
      if (isNaN(m) || isNaN(d) || d === 0) return null;
      const vv = (m / 1000) / d * 1e6;
      return { v: vv, u: "cm³", f: "V = m / ρ", x: [{ label: "mm³", value: fmt(vv * 1e3) }, { label: "L", value: fmt(vv / 1000) }] };
    }
    return null;
  }, [mode, rho, effectiveVol, mass]);

  const showVolInput = mode !== "volume";

  return (
    <Section title="Densità / Peso">
      <Row>
        <SegControl
          value={mode}
          onChange={setMode}
          options={[
            { id: "mass", label: "→ Massa" },
            { id: "density", label: "→ Densità" },
            { id: "volume", label: "→ Volume" },
          ]}
        />
      </Row>
      <Row>
        <Sel
          label="Preset Materiale"
          value={pre}
          onChange={v => { setPre(v); if (MATS[v]) setRho(String(MATS[v].density)); }}
          options={matOptions}
        />
      </Row>
      {mode !== "density" && (
        <Row><FieldStack label="Densità (kg/m³)" value={rho} onChange={setRho} unit="kg/m³" /></Row>
      )}
      {showVolInput && (
        <>
          <Row>
            <SegControl
              value={volMode}
              onChange={setVolMode}
              options={[{ id: "dims", label: "L × W × H" }, { id: "direct", label: "Volume diretto" }]}
            />
          </Row>
          {volMode === "dims" ? (
            <Row>
              <div class="vstack">
                <Sel label="Unità dimensioni" value={dimUnit} onChange={setDimUnit} options={dimUnitOptions} />
                <div class="grid-3">
                  <FieldStack label={`L (${dimUnit})`} value={dimL} onChange={setDimL} />
                  <FieldStack label={`W (${dimUnit})`} value={dimW} onChange={setDimW} />
                  <FieldStack label={`H (${dimUnit})`} value={dimH} onChange={setDimH} />
                </div>
                {dimVolDisplay && (
                  <div class="vol-info">
                    Volume: <span class="vol-info-val">{fmt(dimVolDisplay.cm3)}</span> cm³
                    <span class="vol-info-sep">|</span>
                    <span class="vol-info-val">{fmt(dimVolDisplay.mm3)}</span> mm³
                  </div>
                )}
              </div>
            </Row>
          ) : (
            <Row><FieldStack label="Volume (cm³)" value={vol} onChange={setVol} unit="cm³" /></Row>
          )}
        </>
      )}
      {mode !== "mass" && (
        <Row sep={false}><FieldStack label="Massa (g)" value={mass} onChange={setMass} unit="g" /></Row>
      )}
      {res && <Res value={fmt(res.v)} unit={res.u} formula={res.f} extra={res.x} />}
    </Section>
  );
}
