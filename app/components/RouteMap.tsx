// Schematic export-route map. Positions are real coordinates projected
// equirectangularly: x = (lon - 33) * 18, y = (33 - lat) * 18.
const project = (lon: number, lat: number) => ({
  x: +((lon - 33) * 18).toFixed(1),
  y: +((33 - lat) * 18).toFixed(1),
});

const addis = project(38.74, 9.03);
const djibouti = project(43.15, 11.59);

type Place = { name: string; lon: number; lat: number; anchor?: "start" | "end"; dy?: number };

const destinations: Place[] = [
  { name: "Jeddah", lon: 39.19, lat: 21.49, anchor: "end" },
  { name: "Riyadh", lon: 46.68, lat: 24.71, anchor: "end", dy: 18 },
  { name: "Kuwait City", lon: 47.98, lat: 29.38, anchor: "start" },
  { name: "Doha", lon: 51.53, lat: 25.29, anchor: "end", dy: -12 },
  { name: "Dubai", lon: 55.27, lat: 25.2, anchor: "start", dy: -12 },
  { name: "Muscat", lon: 58.41, lat: 23.59, anchor: "end", dy: 20 },
];

function arc(from: { x: number; y: number }, to: { x: number; y: number }, bend: number) {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const cx = mx - (dy / len) * bend;
  const cy = my + (dx / len) * bend;
  return `M${from.x} ${from.y} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${to.x} ${to.y}`;
}

const grid = [10, 15, 20, 25, 30];
const gridLon = [35, 40, 45, 50, 55, 60];

export default function RouteMap() {
  const corridor = `M${addis.x} ${addis.y} L${djibouti.x} ${djibouti.y}`;
  const routes = destinations.map((d, i) => {
    const p = project(d.lon, d.lat);
    return { ...d, p, path: arc(djibouti, p, i % 2 === 0 ? -40 : 40), delay: 0.9 + i * 0.18 };
  });

  return (
    <svg
      viewBox="0 0 504 504"
      role="img"
      aria-labelledby="route-map-title route-map-desc"
      className="h-auto w-full"
    >
      <title id="route-map-title">Export routes from Ethiopia to the Gulf</title>
      <desc id="route-map-desc">
        Livestock and meat move from Addis Ababa through the Djibouti corridor to Jeddah, Riyadh,
        Kuwait City, Doha, Dubai and Muscat.
      </desc>

      {/* graticule */}
      <g stroke="rgba(230,237,235,0.09)" strokeWidth="1">
        {grid.map((lat) => {
          const y = project(33, lat).y;
          return <line key={`lat${lat}`} x1="0" x2="504" y1={y} y2={y} />;
        })}
        {gridLon.map((lon) => {
          const x = project(lon, 0).x;
          return <line key={`lon${lon}`} y1="0" y2="504" x1={x} x2={x} />;
        })}
      </g>
      <g fill="rgba(230,237,235,0.35)" fontSize="10" fontFamily="var(--font-body)">
        {grid.map((lat) => (
          <text key={`t${lat}`} x="6" y={project(33, lat).y - 5}>
            {lat}°N
          </text>
        ))}
      </g>

      {/* region names */}
      <g
        fill="rgba(230,237,235,0.45)"
        fontSize="12"
        letterSpacing="0.04em"
        fontStyle="italic"
        fontFamily="var(--font-body)"
      >
        <text x="78" y="238" textAnchor="middle">Red Sea</text>
        <text x="300" y="300" textAnchor="middle">Arabian Peninsula</text>
        <text x="330" y="372" textAnchor="middle">Gulf of Aden</text>
        <text x="60" y="492" textAnchor="middle">Ethiopia</text>
      </g>

      {/* routes */}
      <path
        d={corridor}
        pathLength={1}
        className="route"
        fill="none"
        stroke="var(--gold)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {routes.map((r) => (
        <path
          key={r.name}
          id={`route-${r.name.replace(/\s/g, "")}`}
          d={r.path}
          pathLength={1}
          className="route"
          style={{ animationDelay: `${r.delay}s` }}
          fill="none"
          stroke="rgba(227,162,26,0.8)"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      ))}

      {/* cargo moving along routes */}
      {routes.map((r, i) => (
        <circle key={`c${r.name}`} r="3" fill="#fff" className="cargo" opacity="0">
          <set attributeName="opacity" to="1" begin={`${r.delay + 1.6}s`} fill="freeze" />
          <animateMotion
            dur={`${5 + i * 0.6}s`}
            begin={`${r.delay + 1.6}s`}
            repeatCount="indefinite"
            rotate="auto"
          >
            <mpath href={`#route-${r.name.replace(/\s/g, "")}`} />
          </animateMotion>
        </circle>
      ))}

      {/* origin nodes */}
      <g className="route-node" style={{ animationDelay: "0.1s" }}>
        <circle cx={addis.x} cy={addis.y} r="14" fill="rgba(227,162,26,0.2)" />
        <circle cx={addis.x} cy={addis.y} r="6" fill="var(--gold)" />
        <text x={addis.x + 16} y={addis.y + 24} fill="#fff" fontSize="16" fontWeight="600" fontFamily="var(--font-body)">
          Addis Ababa
        </text>
      </g>
      <g className="route-node" style={{ animationDelay: "0.7s" }}>
        <circle cx={djibouti.x} cy={djibouti.y} r="5" fill="var(--gold)" />
        <text x={djibouti.x + 10} y={djibouti.y + 18} fill="#fff" fontSize="15" fontWeight="600" fontFamily="var(--font-body)">
          Djibouti port
        </text>
      </g>

      {/* destination nodes */}
      {routes.map((r) => (
        <g key={`n${r.name}`} className="route-label" style={{ animationDelay: `${r.delay + 1.1}s` }}>
          <circle cx={r.p.x} cy={r.p.y} r="4.5" fill="#ffffff" stroke="var(--gold)" strokeWidth="2" />
          <text
            x={r.p.x + (r.anchor === "end" ? -10 : 10)}
            y={r.p.y + 4 + (r.dy ?? 0)}
            textAnchor={r.anchor}
            fill="rgba(255,255,255,0.92)"
            fontSize="15"
            fontFamily="var(--font-body)"
          >
            {r.name}
          </text>
        </g>
      ))}
    </svg>
  );
}
