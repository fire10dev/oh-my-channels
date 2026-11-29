import React, { useMemo } from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { geoMercator, geoPath, geoCircle } from "d3-geo";
import { feature } from "topojson-client";
import type { FeatureCollection, Feature, Geometry } from "geojson";
import world from "world-atlas/countries-50m.json";
import { Frame, HudProps, PAD } from "../Frame";
import { T, enter, ease, rise } from "../theme";

type LonLat = [number, number];
type Country = Feature<Geometry, { name: string }>;

const countries = (
  feature(world as never, (world as never as { objects: { countries: never } }).objects.countries) as unknown as FeatureCollection<Geometry, { name: string }>
).features as Country[];

/* ---------- 10. MapScene: zoom from region to focus, fill targets, rings, strike arcs ---------- */
export type MapSceneProps = HudProps & {
  title?: string;
  sub?: string;
  focus: string[]; // country names filled in accent (world-atlas names, e.g. "Iran")
  frameOn?: string[]; // countries to frame at the end of the zoom (default = focus)
  startOn?: string[]; // countries framed at frame 0 (default = wider region via padding)
  markers?: { at: LonLat; label: string }[];
  rings?: { at: LonLat; km: number; label?: string }[]; // blast / range rings, true km
  arcs?: { from: LonLat; to: LonLat }[]; // missile / route arcs
};

const byName = (names: string[]) => countries.filter((c) => names.includes(c.properties.name));

export const MapScene: React.FC<MapSceneProps> = (p) => {
  const f = useCurrentFrame();
  const { fps, width: W, height: H } = useVideoConfig();

  const { start, end } = useMemo(() => {
    const fc = (names: string[]): FeatureCollection => ({ type: "FeatureCollection", features: byName(names) });
    const endP = geoMercator().fitExtent([[PAD + 500, 200], [W - PAD, H - 140]], fc(p.frameOn ?? p.focus));
    const startP = p.startOn
      ? geoMercator().fitExtent([[0, 0], [W, H]], fc(p.startOn))
      : geoMercator().fitExtent([[PAD + 500 - 700, 200 - 400], [W - PAD + 700, H - 140 + 400]], fc(p.frameOn ?? p.focus));
    return { start: { s: startP.scale(), t: startP.translate() }, end: { s: endP.scale(), t: endP.translate() } };
  }, [p.focus, p.frameOn, p.startOn, W, H]);

  // zoom: interpolate log-scale + translate
  const z = ease(f, 0, 50);
  const s = Math.exp(interpolate(z, [0, 1], [Math.log(start.s), Math.log(end.s)]));
  const tx = interpolate(z, [0, 1], [start.t[0], end.t[0]]);
  const ty = interpolate(z, [0, 1], [start.t[1], end.t[1]]);
  const proj = geoMercator().scale(s).translate([tx, ty]);
  const path = geoPath(proj);
  const focusSet = new Set(p.focus);
  const fill = ease(f, 30, 50);

  return (
    <Frame {...p}>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <rect width={W} height={H} fill={T.panel} />
        {countries.map((c, i) => {
          const on = focusSet.has(c.properties.name);
          return (
            <path
              key={i}
              d={path(c) ?? ""}
              fill={on ? T.hot : "#17463B"}
              fillOpacity={on ? 0.15 + 0.7 * fill : 1}
              stroke={on ? T.hot : T.line}
              strokeWidth={on ? 2.5 : 1}
              filter={on ? "url(#glow)" : undefined}
            />
          );
        })}
        {p.rings?.map((r, i) => {
          const e = ease(f, 50 + i * 8, 75 + i * 8);
          const circle = geoCircle().center(r.at).radius((r.km / 111.32) * e)();
          const [lx, ly] = proj([r.at[0], r.at[1] - r.km / 111.32]) ?? [0, 0];
          return (
            <g key={`r${i}`} opacity={e}>
              <path d={path(circle) ?? ""} fill={`${T.accent}14`} stroke={T.accent} strokeWidth={2} strokeDasharray="10 8" />
              {r.label && (
                <text x={lx} y={ly + 36} fill={T.accent} fontFamily={T.mono} fontSize={22} textAnchor="middle" letterSpacing={2}>
                  {r.label.toUpperCase()}
                </text>
              )}
            </g>
          );
        })}
        {p.arcs?.map((a, i) => {
          const [x0, y0] = proj(a.from) ?? [0, 0];
          const [x1, y1] = proj(a.to) ?? [0, 0];
          const mx = (x0 + x1) / 2;
          const my = (y0 + y1) / 2 - Math.hypot(x1 - x0, y1 - y0) * 0.35;
          const d = `M${x0},${y0} Q${mx},${my} ${x1},${y1}`;
          const e = ease(f, 40 + i * 10, 80 + i * 10);
          return <path key={`a${i}`} d={d} fill="none" stroke={T.ink} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - e} />;
        })}
        {p.markers?.map((m, i) => {
          const [x, y] = proj(m.at) ?? [0, 0];
          const e = enter(f, fps, 45 + i * 6);
          const pulse = (f % 30) / 30;
          return (
            <g key={`m${i}`} opacity={e}>
              <circle cx={x} cy={y} r={10 + pulse * 26} fill="none" stroke={T.ink} strokeOpacity={1 - pulse} strokeWidth={2} />
              <circle cx={x} cy={y} r={9} fill={T.ink} />
              <text x={x + 20} y={y - 16} fill={T.ink} fontFamily={T.mono} fontSize={24} fontWeight={700} letterSpacing={2}>
                {m.label.toUpperCase()}
              </text>
            </g>
          );
        })}
      </svg>
      {p.title && (
        <div style={{ position: "absolute", left: PAD, top: 220, width: 560 }}>
          <div style={{ ...rise(f, fps, 10), fontSize: 76, fontWeight: 700, lineHeight: 1.05, textShadow: `0 4px 24px ${T.bg}` }}>{p.title}</div>
          {p.sub && <div style={{ ...rise(f, fps, 18), fontSize: 40, color: T.accent, marginTop: 18 }}>{p.sub}</div>}
        </div>
      )}
    </Frame>
  );
};
