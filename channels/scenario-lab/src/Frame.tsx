import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { T, enter, hard } from "./theme";

/** Shared HUD every template sits in: chapter tag, T+ clock, source line, grid. */
export type HudProps = {
  chapter?: string; // "03 · The ladder"
  clock?: string; // "T+ 00:14" — scenario time, our signature element
  source?: string;
};

const pad = 96;

export const Frame: React.FC<HudProps & { children: React.ReactNode }> = ({
  chapter,
  clock,
  source,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const hud = enter(frame, fps, 0);
  const blink = Math.floor(frame / 15) % 2 === 0 ? 1 : 0.35;
  return (
    <AbsoluteFill style={{ background: T.bg, fontFamily: T.sans, color: T.ink }}>
      {/* faint grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${T.line}55 1px, transparent 1px), linear-gradient(90deg, ${T.line}55 1px, transparent 1px)`,
          backgroundSize: "96px 96px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 85%)",
        }}
      />
      <AbsoluteFill>{children}</AbsoluteFill>
      {/* HUD */}
      <AbsoluteFill style={{ opacity: hud, fontFamily: T.mono, fontSize: 22, letterSpacing: 2 }}>
        {chapter && (
          <div style={{ position: "absolute", left: pad, top: 64, color: T.dim, textTransform: "uppercase" }}>
            <span style={{ color: T.accent }}>■ </span>
            {chapter}
          </div>
        )}
        {clock && (
          <div
            style={{
              position: "absolute",
              right: pad,
              top: 56,
              padding: "8px 16px",
              border: `1.5px solid ${T.accent}`,
              color: T.accent,
              fontWeight: 700,
              fontSize: 26,
              background: T.panel,
              boxShadow: hard(6, "#000"),
            }}
          >
            <span style={{ opacity: blink }}>●</span> {clock}
          </div>
        )}
        {source && (
          <div style={{ position: "absolute", left: pad, bottom: 56, color: T.dim, fontSize: 18 }}>
            SOURCE · {source}
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const PAD = pad;
