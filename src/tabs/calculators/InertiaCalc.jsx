import { useState, useMemo } from "preact/hooks";
import { fmt } from "../../utils/convert";
import { Section, Row, FieldStack, Chip, Chips, Stats } from "../../components/ui";

const shapes = [
  { id: "rect", l: "Rett." },
  { id: "circle", l: "Cerchio" },
  { id: "tube", l: "Tubo" },
  { id: "hrect", l: "Cavo" },
];

export default function InertiaCalc() {
  const [sh, setSh] = useState("rect");
  const [v, sv] = useState({ b: "50", h: "100", r: "25", ri: "20", tf: "10", tw: "6" });
  const s = (k, x) => sv(p => ({ ...p, [k]: x }));

  const res = useMemo(() => {
    const b = parseFloat(v.b), h = parseFloat(v.h), r = parseFloat(v.r), ri = parseFloat(v.ri), tf = parseFloat(v.tf), tw = parseFloat(v.tw);
    if (sh === "rect" && !isNaN(b * h)) {
      return [
        { label: "Ix", value: fmt(b * h ** 3 / 12), unit: "mm⁴" },
        { label: "Iy", value: fmt(h * b ** 3 / 12), unit: "mm⁴" },
        { label: "Wx", value: fmt(b * h ** 2 / 6), unit: "mm³" },
        { label: "Area", value: fmt(b * h), unit: "mm²" },
      ];
    }
    if (sh === "circle" && !isNaN(r)) {
      const I = Math.PI * r ** 4 / 4;
      return [
        { label: "I", value: fmt(I), unit: "mm⁴" },
        { label: "W", value: fmt(Math.PI * r ** 3 / 4), unit: "mm³" },
        { label: "Area", value: fmt(Math.PI * r * r), unit: "mm²" },
      ];
    }
    if (sh === "tube" && !isNaN(r * ri)) {
      const I = Math.PI * (r ** 4 - ri ** 4) / 4;
      return [
        { label: "I", value: fmt(I), unit: "mm⁴" },
        { label: "W", value: fmt(I / r), unit: "mm³" },
        { label: "Area", value: fmt(Math.PI * (r * r - ri * ri)), unit: "mm²" },
      ];
    }
    if (sh === "hrect" && !isNaN(b * h * tf * tw)) {
      const bi = b - 2 * tw, hi = h - 2 * tf;
      if (bi <= 0 || hi <= 0) return null;
      const Ix = (b * h ** 3 - bi * hi ** 3) / 12;
      return [
        { label: "Ix", value: fmt(Ix), unit: "mm⁴" },
        { label: "Wx", value: fmt(Ix / (h / 2)), unit: "mm³" },
        { label: "Area", value: fmt(b * h - bi * hi), unit: "mm²" },
      ];
    }
    return null;
  }, [sh, v]);

  return (
    <Section title="Momenti d'Inerzia">
      <div style={{ padding: "4px 16px 8px" }}>
        <Chips>
          {shapes.map(x => <Chip key={x.id} active={sh === x.id} onClick={() => setSh(x.id)}>{x.l}</Chip>)}
        </Chips>
      </div>
      <Row sep={false}>
        <div class="vstack">
          {sh === "rect" && (
            <>
              <FieldStack label="Base b (mm)" value={v.b} onChange={x => s("b", x)} />
              <FieldStack label="Altezza h (mm)" value={v.h} onChange={x => s("h", x)} />
            </>
          )}
          {sh === "circle" && <FieldStack label="Raggio (mm)" value={v.r} onChange={x => s("r", x)} />}
          {sh === "tube" && (
            <>
              <FieldStack label="R est. (mm)" value={v.r} onChange={x => s("r", x)} />
              <FieldStack label="R int. (mm)" value={v.ri} onChange={x => s("ri", x)} />
            </>
          )}
          {sh === "hrect" && (
            <>
              <div class="grid-2">
                <FieldStack label="B (mm)" value={v.b} onChange={x => s("b", x)} />
                <FieldStack label="H (mm)" value={v.h} onChange={x => s("h", x)} />
              </div>
              <div class="grid-2">
                <FieldStack label="tf (mm)" value={v.tf} onChange={x => s("tf", x)} />
                <FieldStack label="tw (mm)" value={v.tw} onChange={x => s("tw", x)} />
              </div>
            </>
          )}
        </div>
      </Row>
      {res && <Stats items={res} />}
    </Section>
  );
}
