import { useState, useMemo } from "preact/hooks";
import { fmt } from "../../utils/convert";
import { Section, Row, FieldStack, Stats } from "../../components/ui";

export default function LaminateCalc() {
  const [v, sv] = useState({ n: "8", t: "0.2", w: "500", h: "300", d: "1550", rc: "40" });
  const s = (k, x) => sv(p => ({ ...p, [k]: x }));

  const res = useMemo(() => {
    const n = parseInt(v.n), t = parseFloat(v.t), w = parseFloat(v.w), h = parseFloat(v.h), d = parseFloat(v.d), rc = parseFloat(v.rc);
    if ([n, t, w, h, d].some(isNaN)) return null;
    const thk = n * t;
    const vol = w * h * thk;
    const mg = d * vol * 1e-9 * 1000;
    return [
      { label: "Spessore", value: fmt(thk), unit: "mm" },
      { label: "Massa", value: fmt(mg), unit: "g" },
      { label: "Massa", value: fmt(mg / 1000), unit: "kg" },
      { label: "Fraz. fibra", value: isNaN(rc) ? "—" : fmt(100 - rc), unit: "%wt" },
    ];
  }, [v]);

  return (
    <Section title="Laminato">
      <Row sep={false}>
        <div class="vstack">
          <div class="grid-2">
            <FieldStack label="N° Plies" value={v.n} onChange={x => s("n", x)} />
            <FieldStack label="Spess. ply (mm)" value={v.t} onChange={x => s("t", x)} />
          </div>
          <div class="grid-2">
            <FieldStack label="Larg. (mm)" value={v.w} onChange={x => s("w", x)} />
            <FieldStack label="Alt. (mm)" value={v.h} onChange={x => s("h", x)} />
          </div>
          <div class="grid-2">
            <FieldStack label="ρ (kg/m³)" value={v.d} onChange={x => s("d", x)} />
            <FieldStack label="% Resina" value={v.rc} onChange={x => s("rc", x)} />
          </div>
        </div>
      </Row>
      {res && <Stats items={res} />}
    </Section>
  );
}
