import React from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { Frame, HudProps, PAD } from "../Frame";
import { T, rise, hard } from "../theme";
import { Operator, PoseName } from "./Operator";

/* ---------- 11. Still: B-roll image with slow Ken Burns, optional duotone + Operator ---------- */
export type StillProps = HudProps & {
  src: string; // path under public/
  mode: "photo" | "duotone" | "paper"; // duotone: dark→cream on forest (negative); paper: dark→forest ink on warm paper
  char?: CharLayer; // one cut-out PNG layer, feet on bottom edge
  chars?: CharLayer[]; // ensemble: several cast members, staggered entrance
  caption?: string;
  operator?: { pose: PoseName; x: number; y: number; scale?: number };
};

export type CharLayer = { src: string; x: number; h: number; flip?: boolean; delay?: number; bottom?: number };

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

export const Still: React.FC<StillProps> = (p) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames: D } = useVideoConfig();
  const z = interpolate(f, [0, D], [1.0, 1.08]);
  const dx = interpolate(f, [0, D], [0, -30]);
  const [ir, ig, ib] = hex(T.ink);
  const [br, bgc, bb] = hex(T.bg);
  const [pr, pg, pb] = hex(T.paper);
  const [kr, kg, kb] = hex(T.paperInk);
  const layers = [...(p.char ? [p.char] : []), ...(p.chars ?? [])];
  return (
    <Frame {...p}>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <filter id="duo" colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues={`${ir} ${br}`} />
            <feFuncG type="table" tableValues={`${ig} ${bgc}`} />
            <feFuncB type="table" tableValues={`${ib} ${bb}`} />
          </feComponentTransfer>
        </filter>
        <filter id="paper" colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues={`${kr} ${pr}`} />
            <feFuncG type="table" tableValues={`${kg} ${pg}`} />
            <feFuncB type="table" tableValues={`${kb} ${pb}`} />
          </feComponentTransfer>
        </filter>
      </svg>
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <Img
          src={staticFile(p.src)}
          style={{
            width: "100%", height: "100%", objectFit: "cover",
            transform: `scale(${z}) translateX(${dx}px)`,
            filter: p.mode === "duotone" ? "url(#duo)" : p.mode === "paper" ? "url(#paper)" : "sepia(.25) saturate(.8) brightness(.85)",
          }}
        />
        {/* bottom fade so HUD + caption stay readable */}
        <div style={{ position: "absolute", inset: 0, background: p.mode === "paper"
          ? `linear-gradient(180deg, ${T.bg}ee 0%, ${T.bg}88 8%, transparent 17%, transparent 88%, ${T.bg}aa 100%)`
          : `linear-gradient(180deg, ${T.bg}99 0%, transparent 22%, transparent 60%, ${T.bg}ee 100%)` }} />
      </div>
      {layers.map((c, i) => {
        const cIn = interpolate(f - (c.delay ?? 4 + i * 5), [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const bob = Math.sin(f / 10 + i * 1.7) * 4;
        return (
          <Img
            key={i}
            src={staticFile(c.src)}
            style={{
              position: "absolute", left: c.x, bottom: (c.bottom ?? -10) + bob, height: c.h,
              opacity: cIn, filter: `drop-shadow(0 0 3px ${T.paper}) drop-shadow(0 0 3px ${T.paper}) drop-shadow(0 0 8px ${T.paper})`,
              transform: `translateY(${(1 - cIn) * 60}px) scaleX(${c.flip ? -1 : 1})`,
            }}
          />
        );
      })}
      {p.caption && (
        <div style={{ ...rise(f, fps, 8), position: "absolute", left: PAD, bottom: 110, fontSize: 44, fontWeight: 700, background: T.panel, padding: "14px 26px", boxShadow: hard(10, "#000"), maxWidth: 1100 }}>
          {p.caption}
        </div>
      )}
      {p.operator && <Operator {...p.operator} delay={6} />}
    </Frame>
  );
};
