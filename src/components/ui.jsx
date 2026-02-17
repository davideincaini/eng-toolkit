export function Section({ title, children }) {
  return (
    <div class="section">
      {title && <div class="section-title">{title}</div>}
      {children}
    </div>
  );
}

export function Row({ children, sep = true }) {
  return (
    <div class="row">
      <div class={`row-inner${sep ? " row-inner--sep" : ""}`}>{children}</div>
    </div>
  );
}

export function Field({ label, value, onChange, unit, placeholder, readOnly }) {
  return (
    <div class="field-wrap">
      {label && <span class="field-label">{label}</span>}
      <div class="field-input-wrap">
        <input
          type="number"
          inputMode="decimal"
          value={value}
          onInput={e => onChange?.(e.target.value)}
          placeholder={placeholder || "0"}
          readOnly={readOnly}
          class={`field-input${readOnly ? " field-input--readonly" : ""}`}
        />
        {unit && <span class="field-unit">{unit}</span>}
      </div>
    </div>
  );
}

export function FieldStack({ label, value, onChange, unit, placeholder, readOnly }) {
  return (
    <div>
      {label && <div class="fstack-label">{label}</div>}
      <div class="fstack-input-wrap">
        <input
          type="number"
          inputMode="decimal"
          value={value}
          onInput={e => onChange?.(e.target.value)}
          placeholder={placeholder || "0"}
          readOnly={readOnly}
          class={`fstack-input${readOnly ? " fstack-input--readonly" : ""}`}
        />
        {unit && <span class="field-unit">{unit}</span>}
      </div>
    </div>
  );
}

export function Sel({ label, value, onChange, options }) {
  return (
    <div>
      {label && <div class="sel-label">{label}</div>}
      <select value={value} onChange={e => onChange(e.target.value)} class="sel-select">
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

export function Chip({ children, active, onClick }) {
  return (
    <button onClick={onClick} class={`chip${active ? " chip--active" : " chip--inactive"}`}>
      {children}
    </button>
  );
}

export function Chips({ children }) {
  return <div class="chips">{children}</div>;
}

export function Res({ value, unit, formula, extra }) {
  return (
    <div class="res">
      <div class="res-main">
        <span class="res-value">{value}</span>
        <span class="res-unit">{unit}</span>
      </div>
      {formula && <div class="res-formula">{formula}</div>}
      {extra?.length > 0 && (
        <div class="res-extras">
          {extra.map((e, i) => (
            <span key={i} class="res-extra">
              <span class="res-extra-label">{e.label}: </span>
              <span class="res-extra-value">{e.value}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function Stats({ items }) {
  return (
    <div class="stats">
      {items.map((r, i) => (
        <div key={i} class="stat">
          <div class="stat-label">{r.label}</div>
          <span class="stat-value">{r.value}</span>
          <span class="stat-unit">{r.unit}</span>
        </div>
      ))}
    </div>
  );
}

export function Badge({ children, color = "blue" }) {
  const colorMap = {
    blue: { bg: "var(--blue-bg)", fg: "var(--blue)" },
    indigo: { bg: "rgba(88,86,214,0.08)", fg: "var(--indigo)" },
    grey: { bg: "rgba(142,142,147,0.08)", fg: "var(--label-ter)" },
  };
  const c = colorMap[color] || colorMap.blue;
  return (
    <span class="badge" style={{ background: c.bg, color: c.fg }}>
      {children}
    </span>
  );
}

export function SegControl({ options, value, onChange }) {
  return (
    <div class="seg-control">
      {options.map(o => (
        <button
          key={o.id}
          onClick={() => onChange(o.id)}
          class={`seg-btn${value === o.id ? " seg-btn--active" : " seg-btn--inactive"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
