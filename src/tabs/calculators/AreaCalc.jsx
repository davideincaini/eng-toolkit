import { useState, useMemo } from "preact/hooks";
import { fmt } from "../../utils/convert";
import { Section, Row, FieldStack, Chip, Chips, Res } from "../../components/ui";

const shapes = [
  { id: "rect", l: "Rett." },
  { id: "circle", l: "Cerchio" },
  { id: "tri", l: "Triang." },
  { id: "ellipse", l: "Ellisse" },
  { id: "ring", l: "Corona" },
];

export default function AreaCalc() {
  const [sh, setSh] = useState("rect");
  const [v, sv] = useState({ a: "100", b: "50", r: "25", h: "80" });
  const s = (k, x) => sv(p => ({ ...p, [k]: x }));

  const res = useMemo(() => {
    const a = parseFloat(v.a), b = parseFloat(v.b), r = parseFloat(v.r), h = parseFloat(v.h);
    if (sh === "rect") return isNaN(a * b) ? null : { v: a * b, f: `${a} × ${b}` };
    if (sh === "circle") return isNaN(r) ? null : { v: Math.PI * r * r, f: `π · ${r}²` };
    if (sh === "tri") return isNaN(a * h) ? null : { v: 0.5 * a * h, f: `½ · ${a} · ${h}` };
    if (sh === "ellipse") return isNaN(a * b) ? null : { v: Math.PI * a * b, f: `π · ${a} · ${b}` };
    if (sh === "ring") return isNaN(a * b) ? null : { v: Math.PI * (a * a - b * b), f: `π · (${a}² − ${b}²)` };
    return null;
  }, [sh, v]);

  return (
    <Section title="Aree">
      <div style={{ padding: "4px 16px 8px" }}>
        <Chips>
          {shapes.map(x => <Chip key={x.id} active={sh === x.id} onClick={() => setSh(x.id)}>{x.l}</Chip>)}
        </Chips>
      </div>
      <Row sep={false}>
        <div class="vstack">
          {(sh === "rect" || sh === "ellipse" || sh === "ring") && (
            <>
              <FieldStack label={sh === "ring" ? "R est. (mm)" : sh === "ellipse" ? "Semiasse a (mm)" : "Lato a (mm)"} value={v.a} onChange={x => s("a", x)} />
              <FieldStack label={sh === "ring" ? "R int. (mm)" : sh === "ellipse" ? "Semiasse b (mm)" : "Lato b (mm)"} value={v.b} onChange={x => s("b", x)} />
            </>
          )}
          {sh === "circle" && <FieldStack label="Raggio (mm)" value={v.r} onChange={x => s("r", x)} />}
          {sh === "tri" && (
            <>
              <FieldStack label="Base (mm)" value={v.a} onChange={x => s("a", x)} />
              <FieldStack label="Altezza (mm)" value={v.h} onChange={x => s("h", x)} />
            </>
          )}
        </div>
      </Row>
      {res && (
        <Res
          value={fmt(res.v)}
          unit="mm²"
          formula={res.f}
          extra={[
            { label: "cm²", value: fmt(res.v / 100) },
            { label: "m²", value: fmt(res.v / 1e6) },
            { label: "in²", value: fmt(res.v / 645.16) },
          ]}
        />
      )}
    </Section>
  );
}
