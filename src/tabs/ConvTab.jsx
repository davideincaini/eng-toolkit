import { useState, useMemo, useEffect } from "preact/hooks";
import { CATS } from "../data/units";
import { convTemp, fmt } from "../utils/convert";
import { Section, Row, FieldStack, Sel, Chip, Chips } from "../components/ui";

export default function ConvTab() {
  const [cat, setCat] = useState("length");
  const [from, setFrom] = useState("mm");
  const [to, setTo] = useState("in");
  const [val, setVal] = useState("1");
  const c = CATS[cat];
  const opts = Object.entries(c.units).map(([k, v]) => ({ value: k, label: v.label }));

  useEffect(() => {
    const k = Object.keys(CATS[cat].units);
    setFrom(k[0]);
    setTo(k[Math.min(1, k.length - 1)]);
  }, [cat]);

  const result = useMemo(() => {
    const v2 = parseFloat(val);
    if (isNaN(v2)) return "";
    if (c.custom) return fmt(convTemp(v2, from, to));
    const fF = c.units[from]?.factor, fT = c.units[to]?.factor;
    if (!fF || !fT) return "";
    return fmt(v2 * fF / fT);
  }, [val, from, to, c]);

  const all = useMemo(() => {
    const v2 = parseFloat(val);
    if (isNaN(v2)) return [];
    return Object.entries(c.units)
      .filter(([k]) => k !== from)
      .map(([k, u]) => ({
        unit: k,
        label: u.label,
        value: fmt(c.custom ? convTemp(v2, from, k) : v2 * (c.units[from]?.factor || 1) / (u.factor || 1)),
      }));
  }, [val, from, c]);

  return (
    <div class="tab-content">
      <Chips>
        {Object.entries(CATS).map(([k, cc]) => (
          <Chip key={k} active={cat === k} onClick={() => setCat(k)}>{cc.icon} {cc.label}</Chip>
        ))}
      </Chips>

      <Section>
        <Row><FieldStack label="Valore" value={val} onChange={setVal} /></Row>
        <Row>
          <div class="grid-2">
            <Sel label="Da" value={from} onChange={setFrom} options={opts} />
            <Sel label="A" value={to} onChange={setTo} options={opts} />
          </div>
        </Row>
        <Row sep={false}><FieldStack label="Risultato" value={result} readOnly /></Row>
        <div style={{ padding: "8px 16px 14px" }}>
          <button onClick={() => { const t = from; setFrom(to); setTo(t); }} class="btn-swap">
            ⇄ Inverti
          </button>
        </div>
      </Section>

      <Section title="Tutte le conversioni">
        {all.map((r, i) => (
          <div key={r.unit} class={`conv-row${i < all.length - 1 ? " conv-row--sep" : ""}`}>
            <span class="conv-label">{r.label}</span>
            <span class={`conv-value${r.unit === to ? " conv-value--highlight" : ""}`}>{r.value}</span>
          </div>
        ))}
      </Section>
    </div>
  );
}
