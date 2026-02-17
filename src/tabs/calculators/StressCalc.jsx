import { useState, useMemo } from "preact/hooks";
import { CATS } from "../../data/units";
import { fmt } from "../../utils/convert";
import { Section, Row, FieldStack, Sel, SegControl, Res } from "../../components/ui";

const forceOpts = Object.entries(CATS.force.units).map(([k, u]) => ({ value: k, label: u.label }));
const areaOpts = Object.entries(CATS.area.units).map(([k, u]) => ({ value: k, label: u.label }));

export default function StressCalc() {
  const [mode, setMode] = useState("fa");
  const [v, sv] = useState({ F: "10", Fu: "kN", A: "100", Au: "mm²", E: "130", eps: "0.005" });
  const s = (k, x) => sv(p => ({ ...p, [k]: x }));

  const res = useMemo(() => {
    if (mode === "fa") {
      const F = parseFloat(v.F), A = parseFloat(v.A);
      if (isNaN(F) || isNaN(A) || A === 0) return null;
      const Fn = F * (CATS.force.units[v.Fu]?.factor || 1);
      const Am = A * (CATS.area.units[v.Au]?.factor || 1);
      const sg = Fn / Am;
      return {
        v: fmt(sg / 1e6), u: "MPa", f: "σ = F / A",
        x: [
          { label: "GPa", value: fmt(sg / 1e9) },
          { label: "psi", value: fmt(sg / 6894.76) },
          { label: "ksi", value: fmt(sg / 6.89476e6) },
        ],
      };
    }
    const E = parseFloat(v.E), eps = parseFloat(v.eps);
    if (isNaN(E) || isNaN(eps)) return null;
    const sg = E * 1000 * eps;
    return {
      v: fmt(sg), u: "MPa", f: `σ = ${v.E} GPa × ${v.eps}`,
      x: [{ label: "GPa", value: fmt(sg / 1000) }],
    };
  }, [mode, v]);

  return (
    <Section title="Stress / Strain">
      <Row>
        <SegControl
          value={mode}
          onChange={setMode}
          options={[{ id: "fa", label: "σ = F/A" }, { id: "hooke", label: "σ = E·ε" }]}
        />
      </Row>
      <Row sep={false}>
        <div class="vstack">
          {mode === "fa" && (
            <>
              <div class="grid-2">
                <FieldStack label="Forza" value={v.F} onChange={x => s("F", x)} />
                <Sel label="Unità F" value={v.Fu} onChange={x => s("Fu", x)} options={forceOpts} />
              </div>
              <div class="grid-2">
                <FieldStack label="Area" value={v.A} onChange={x => s("A", x)} />
                <Sel label="Unità A" value={v.Au} onChange={x => s("Au", x)} options={areaOpts} />
              </div>
            </>
          )}
          {mode === "hooke" && (
            <>
              <FieldStack label="Modulo E (GPa)" value={v.E} onChange={x => s("E", x)} />
              <FieldStack label="Deformazione ε" value={v.eps} onChange={x => s("eps", x)} />
            </>
          )}
        </div>
      </Row>
      {res && <Res value={res.v} unit={res.u} formula={res.f} extra={res.x} />}
    </Section>
  );
}
