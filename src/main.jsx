import { render } from "preact";
import App from "./App";

render(<App />, document.getElementById("root"));

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/eng-toolkit/sw.js").catch(() => {});
  });
}
