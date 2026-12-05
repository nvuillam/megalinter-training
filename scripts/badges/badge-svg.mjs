// The badge of a level, as an SVG. No external font or image: it renders the same everywhere.
const COLORS = { 1: ["#0b7a75", "#14b8a6"], 2: ["#3730a3", "#6366f1"], 3: ["#9a3412", "#f97316"] };

function escape(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function badgeSvg(level, badgeName, issuer) {
  const [dark, light] = COLORS[level] || COLORS[1];
  const words = badgeName.replace(/^MegaLinter /, "");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="276" viewBox="0 0 240 276" role="img" aria-label="${escape(badgeName)}">
  <title>${escape(badgeName)}</title>
  <defs>
    <linearGradient id="g${level}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${light}"/>
      <stop offset="1" stop-color="${dark}"/>
    </linearGradient>
  </defs>
  <path d="M120 6 L226 66 L226 186 L120 270 L14 186 L14 66 Z" fill="url(#g${level})" stroke="${dark}" stroke-width="4"/>
  <path d="M120 22 L212 74 L212 180 L120 254 L28 180 L28 74 Z" fill="none" stroke="#ffffff" stroke-opacity="0.5" stroke-width="2"/>
  <text x="120" y="78" text-anchor="middle" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="17" font-weight="700" fill="#ffffff">MegaLinter</text>
  <text x="120" y="140" text-anchor="middle" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="64" font-weight="800" fill="#ffffff">${level}</text>
  <text x="120" y="176" text-anchor="middle" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="16" font-weight="700" fill="#ffffff">${escape(words)}</text>
  <text x="120" y="214" text-anchor="middle" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="11" fill="#ffffff" fill-opacity="0.9">${escape(issuer)} training</text>
</svg>
`;
}
