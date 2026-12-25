import type { PilotCopy } from "./fatherChildContent";

/** Own simplified overview of the coast. Deliberately without islands, passages or a route. */
const project = ([lon, lat]: readonly [number, number]) =>
  [Math.round((lon - 13.95) * 140), Math.round((45.5 - lat) * 175)] as const;

const coast = [[13.95, 44.95], [14.18, 45.1], [14.28, 45.32], [14.44, 45.33], [14.7, 45.13], [14.9, 44.98], [14.9, 44.7], [15.07, 44.5], [15.3, 44.3], [15.2, 44.12], [15.31, 44.04], [15.45, 43.93], [15.88, 43.7], [15.95, 43.52], [16.25, 43.51], [16.45, 43.5], [16.7, 43.43], [16.95, 43.3]] as const;
const land = `M${coast.map(point => project(point).join(" ")).join("L")}L420 385L420 0L0 0Z`;
const places = [["rijeka", [14.44, 45.33]], ["split", [16.45, 43.5]]] as const;

export function PilotAreaMap({ copy }: { copy: PilotCopy["area"] }) {
  const [homeX, homeY] = project([15.31, 44.04]);
  const [areaX, areaY] = project([15.17, 43.86]);
  return (
    <svg viewBox="0 0 420 385" role="img" aria-label={copy.mapLabel} className="block h-auto w-full rounded-2xl bg-sky-100">
      <path d={land} strokeWidth="2" strokeLinejoin="round" className="fill-slate-200 stroke-slate-400" />
      <ellipse cx={areaX} cy={areaY} rx="52" ry="30" transform={`rotate(42 ${areaX} ${areaY})`} className="fill-sky-300" />
      <text x="255" y="130" textAnchor="middle" className="fill-slate-700 text-xl">{copy.country}</text>
      <text x="80" y="340" textAnchor="middle" className="fill-sky-900 text-xl italic">{copy.sea}</text>
      {places.map(([id, point]) => {
        const [x, y] = project(point);
        return (
          <g key={id}>
            <circle cx={x} cy={y} r="5" className="fill-slate-700" />
            <text x={x + 10} y={y - 6} className="fill-slate-800 text-lg">{copy.places[id]}</text>
          </g>
        );
      })}
      <circle cx={homeX} cy={homeY} r="9" strokeWidth="3" className="fill-sky-800 stroke-white" />
      <text x={homeX + 16} y={homeY - 2} className="fill-slate-900 text-xl font-bold">{copy.places.sukosan}</text>
    </svg>
  );
}
