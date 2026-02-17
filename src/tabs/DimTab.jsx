import { useState, useMemo } from "preact/hooks";
import { CATS } from "../data/units";
import { DIM_QTY } from "../data/dimensions";
import { fmt } from "../utils/convert";
import { Section, Row, FieldStack, Sel, Badge } from "../components/ui";

const dimOpts = [
  { value: "force", label: "Forza" },
  { value: "area", label: "Area" },
  { value: "volume", label: "Volume" },
  { value: "length", label: "Lunghezza" },
  { value: "mass", label: "Massa" },
  { value: "pressure", label: "Pressione" },
  { value: "energy", label: "Energia" },
  { value: "power", label: "Potenza" },
  { value: "velocity", label: "Velocità" },
  { value: "density", label: "Densità" },
];

const dimMap = {
  "force/area":    { n: "Pressione/Stress", s: "Pa",      d: "M·L⁻¹·T⁻²" },
  "force*length":  { n: "Energia/Momento",  s: "J / N·m", d: "M·L²·T⁻²" },
  "length*force":  { n: "Energia/Momento",  s: "J / N·m", d: "M·L²·T⁻²" },
  "mass/volume":   { n: "Densità",          s: "kg/m³",   d: "M·L⁻³" },
  "force/length":  { n: "Rig. lineare",     s: "N/m",     d: "M·T⁻²" },
  "energy/mass":   { n: "En. specifica",    s: "J/kg",    d: "L²·T⁻²" },
  "power/area":    { n: "Flusso termico",   s: "W/m²",    d: "M·T⁻³" },
  "area/force":    { n: "Cedevolezza",      s: "Pa⁻¹",    d: "M⁻¹·L·T²" },
  "volume/mass":   { n: "Vol. specifico",   s: "m³/kg",   d: "M⁻¹·L³" },
};

function getUnitOpts(dim) {
  const c = CATS[dim];
  if (!c) return [{ value: "—", label: "—" }];
  return Object.entries(c.units).map(([k, v]) => ({ value: k, label: v.label }));
}

export default function DimTab() {
  const [search, setSearch] = useState("");
  const [inp, setInp] = useState([
    { value: "10", unit: "kN", dim: "force" },
    { value: "200", unit: "mm²", dim: "area" },
  ]);
  const [op, setOp] = useState("divide");

  const upd = (i, p) => {
    const n = [...inp];
    n[i] = { ...n[i], ...p };
    setInp(n);
  };

  const res = useMemo(() => {
    const a = parseFloat(inp[0].value), b = parseFloat(inp[1].value);
    if (isNaN(a) || isNaN(b)) return null;
    let fA = 1, fB = 1;
    for (const cat of Object.values(CATS)) {
      if (cat.units[inp[0].unit]?.factor != null) fA = cat.units[inp[0].unit].factor;
      if (cat.units[inp[1].unit]?.factor != null) fB = cat.units[inp[1].unit].factor;
    }
    const siA = a * fA, siB = b * fB;
    if (op === "divide" && siB === 0) return { error: "Divisione per zero" };
    const r = op === "multiply" ? siA * siB : siA / siB;
    const key = `${inp[0].dim}${op === "divide" ? "/" : "*"}${inp[1].dim}`;
    const f = dimMap[key];
    return { value: fmt(r), si: f?.s || "SI", name: f?.n || "—", dims: f?.d || "—" };
  }, [inp, op]);

  const filtered = Object.entries(DIM_QTY).filter(([n]) =>
    n.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div class="tab-content">
      <Section title="Calcolatore Dimensionale">
        <div class="dim-subtitle">Combina due grandezze — identifica la dimensione risultante.</div>
        {inp.map((item, i) => (
          <Row key={i} sep={i === 0}>
            <div class="dim-label">Grandezza {i + 1}</div>
            <div class="grid-2">
              <Sel
                label="Tipo"
                value={item.dim}
                onChange={v => {
                  const u = Object.keys(CATS[v]?.units || {});
                  upd(i, { dim: v, unit: u[0] || "—" });
                }}
                options={dimOpts}
              />
              <Sel label="Unità" value={item.unit} onChange={v => upd(i, { unit: v })} options={getUnitOpts(item.dim)} />
            </div>
            <FieldStack label="Valore" value={item.value} onChange={v => upd(i, { value: v })} />
            {i === 0 && (
              <button onClick={() => setOp(o => o === "multiply" ? "divide" : "multiply")} class="btn-op">
                {op === "multiply" ? "×" : "÷"}
              </button>
            )}
          </Row>
        ))}
        {res && !res.error && (
          <div class="dim-result">
            <div class="res-main">
              <span style={{ fontSize: 24, fontWeight: 700, color: "var(--blue)", wordBreak: "break-all" }}>{res.value}</span>
              <span style={{ fontSize: 15, color: "var(--blue)", fontWeight: 600 }}>{res.si}</span>
            </div>
            <div style={{ marginTop: 6, display: "flex", gap: 6, flexWrap: "wrap" }}>
              {res.name !== "—" && <Badge>{res.name}</Badge>}
              <Badge color="indigo">{res.dims}</Badge>
            </div>
          </div>
        )}
        {res?.error && <div class="dim-error">{res.error}</div>}
      </Section>

      <Section title="Riferimento Grandezze">
        <div class="dim-search-wrap">
          <input
            type="text"
            value={search}
            onInput={e => setSearch(e.target.value)}
            placeholder="Cerca..."
            class="search-input"
          />
        </div>
        {filtered.map(([n, q], i) => (
          <div key={n} class={`ref-item${i < filtered.length - 1 ? " ref-item--sep" : ""}`}>
            <div class="ref-name">{n}</div>
            <div class="ref-formula">{q.f}</div>
            <div class="ref-badges">
              <Badge color="indigo">{q.d}</Badge>
              <Badge color="grey">{q.e}</Badge>
            </div>
          </div>
        ))}
      </Section>
    </div>
  );
}
