import { useState, useMemo } from "preact/hooks";
import { fmt } from "../../utils/convert";
import { Section, Row, FieldStack, Chip, Chips, Res } from "../../components/ui";

const shapes = [
  { id: "box", l: "Box" },
  { id: "cyl", l: "Cilindro" },
  { id: "sph", l: "Sfera" },
  { id: "tube", l: "Tubo" },
];

export default function VolCalc() {
  const [sh, setSh] = useState("box");
  const [v, sv] = useState({ l: "100", w: "50", h: "30", r: "25", ri: "20" });
  const s = (k, x) => sv(p => ({ ...p, [k]: x }));

  const res = useMemo(() => {
    const l = parseFloat(v.l), w = parseFloat(v.w), h = parseFloat(v.h), r = parseFloat(v.r), ri = parseFloat(v.ri);
    if (sh === "box") return isNaN(l * w * h) ? null : { v: l * w * h, f: `${l} × ${w} × ${h}` };
    if (sh === "cyl") return isNaN(r * h) ? null : { v: Math.PI * r * r * h, f: `π · ${r}² · ${h}` };
    if (sh === "sph") return isNaN(r) ? null : { v: 4 / 3 * Math.PI * r ** 3, f: `4/3 · π · ${r}³` };
    if (sh === "tube") return isNaN(r * ri * h) ? null : { v: Math.PI * (r * r - ri * ri) * h, f: `π · (R² − r²) · h` };
    return null;
  }, [sh, v]);

  return (
    <Section title="Volumi">
      <div style={{ padding: "4px 16px 8px" }}>
        <Chips>
          {shapes.map(x => <Chip key={x.id} active={sh === x.id} onClick={() => setSh(x.id)}>{x.l}</Chip>)}
        </Chips>
      </div>
      <Row sep={false}>
        <div class="vstack">
          {sh === "box" && (
            <>
              <FieldStack label="L (mm)" value={v.l} onChange={x => s("l", x)} />
              <FieldStack label="W (mm)" value={v.w} onChange={x => s("w", x)} />
              <FieldStack label="H (mm)" value={v.h} onChange={x => s("h", x)} />
            </>
          )}
          {sh === "cyl" && (
            <>
              <FieldStack label="R (mm)" value={v.r} onChange={x => s("r", x)} />
              <FieldStack label="H (mm)" value={v.h} onChange={x => s("h", x)} />
            </>
          )}
          {sh === "sph" && <FieldStack label="R (mm)" value={v.r} onChange={x => s("r", x)} />}
          {sh === "tube" && (
            <>
              <FieldStack label="R est. (mm)" value={v.r} onChange={x => s("r", x)} />
              <FieldStack label="R int. (mm)" value={v.ri} onChange={x => s("ri", x)} />
              <FieldStack label="H (mm)" value={v.h} onChange={x => s("h", x)} />
            </>
          )}
        </div>
      </Row>
      {res && (
        <Res
          value={fmt(res.v)}
          unit="mm³"
          formula={res.f}
          extra={[
            { label: "cm³", value: fmt(res.v / 1e3) },
            { label: "L", value: fmt(res.v / 1e6) },
          ]}
        />
      )}
    </Section>
  );
}
