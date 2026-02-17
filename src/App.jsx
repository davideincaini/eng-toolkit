import { useState } from "preact/hooks";
import "./styles/app.css";
import ConvTab from "./tabs/ConvTab";
import DimTab from "./tabs/DimTab";
import CalcTab from "./tabs/CalcTab";
import MatTab from "./tabs/MatTab";

const tabs = [
  { id: "conv", label: "Converti", icon: "⇄" },
  { id: "dim", label: "Analisi", icon: "∑" },
  { id: "calc", label: "Calcola", icon: "⊞" },
  { id: "mat", label: "Materiali", icon: "◈" },
];

export default function App() {
  const [tab, setTab] = useState("conv");

  return (
    <div class="app">
      <header class="header">
        <div class="header-title">Engineering Toolkit</div>
      </header>

      <main class="main">
        {tab === "conv" && <ConvTab />}
        {tab === "dim" && <DimTab />}
        {tab === "calc" && <CalcTab />}
        {tab === "mat" && <MatTab />}
      </main>

      <nav class="tab-bar">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            class={`tab-btn ${tab === t.id ? "tab-btn--active" : "tab-btn--inactive"}`}
          >
            <span class="tab-icon">{t.icon}</span>
            <span class="tab-label">{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
