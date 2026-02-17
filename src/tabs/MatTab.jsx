import { MATS } from "../data/materials";
import { fmt } from "../utils/convert";
import { Section } from "../components/ui";

const matEntries = Object.entries(MATS);

export default function MatTab() {
  return (
    <div class="tab-content">
      <Section title="Confronto Materiali">
        <div class="mat-subtitle">Valori tipici — consulta datasheet per uso strutturale.</div>
        {matEntries.map(([k, m], i) => {
          const sE = m.E / (m.density / 1000);
          const sS = m.sigma / (m.density / 1000);
          return (
            <div key={k} class={`mat-item${i < matEntries.length - 1 ? " mat-item--sep" : ""}`}>
              <div class="mat-name">{m.label}</div>
              <div class="mat-props">
                <div>
                  <div class="mat-prop-label">ρ kg/m³</div>
                  <div class="mat-prop-value">{m.density}</div>
                </div>
                <div>
                  <div class="mat-prop-label">E GPa</div>
                  <div class="mat-prop-value">{m.E}</div>
                </div>
                <div>
                  <div class="mat-prop-label">σ MPa</div>
                  <div class="mat-prop-value">{m.sigma}</div>
                </div>
              </div>
              <div class="mat-specific">
                <div>
                  <div class="mat-prop-label">E/ρ</div>
                  <div class="mat-spec-value mat-spec-value--stiff">{fmt(sE, 1)}</div>
                </div>
                <div>
                  <div class="mat-prop-label">σ/ρ</div>
                  <div class="mat-spec-value mat-spec-value--str">{fmt(sS, 1)}</div>
                </div>
              </div>
            </div>
          );
        })}
      </Section>
      <div class="mat-footer">E/ρ = rigidezza specifica · σ/ρ = resistenza specifica</div>
    </div>
  );
}
