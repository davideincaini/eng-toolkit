export function convTemp(v, from, to) {
  if (from === to) return v;
  let k;
  if (from === "°C") k = v + 273.15;
  else if (from === "°F") k = (v - 32) * 5 / 9 + 273.15;
  else k = v;
  if (to === "°C") return k - 273.15;
  if (to === "°F") return (k - 273.15) * 9 / 5 + 32;
  return k;
}

export function fmt(n, d = 6) {
  if (n === 0) return "0";
  const a = Math.abs(n);
  if (a < 1e-12 || a > 1e12) return n.toExponential(3);
  if (a < 0.001) return n.toExponential(3);
  return parseFloat(n.toFixed(d)).toString();
}
