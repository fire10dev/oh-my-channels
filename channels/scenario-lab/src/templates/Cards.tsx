import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Frame, HudProps, PAD } from "../Frame";
import { T, enter, rise, ease, hard } from "../theme";

/* ---------- 1. BigNumber: count-up hero stat ---------- */
export type BigNumberProps = HudProps & {
  label: string; // small caps line above
  value: number;
  decimals?: number;
  prefix?: string; // "~", "−", "$"
  suffix?: string; // " KT", "%", " M"
  caption?: string; // accent line under
};
export const BigNumber: React.FC<BigNumberProps> = (p) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = p.value * ease(f, 6, 40);
  const txt = n.toLocaleString("en-US", {
    minimumFractionDigits: p.decimals ?? 0,
    maximumFractionDigits: p.decimals ?? 0,
  });
  return (
    <Frame {...p}>
      <div style={{ position: "absolute", left: PAD, top: 300 }}>
        <div style={{ ...rise(f, fps, 0), fontFamily: T.mono, fontSize: 28, color: T.dim, letterSpacing: 3, textTransform: "uppercase" }}>
          {p.label}
        </div>
        <div style={{ ...rise(f, fps, 4), fontSize: 280, fontWeight: 700, lineHeight: 1, letterSpacing: -8, fontVariantNumeric: "tabular-nums" }}>
          {p.prefix}
          {txt}
          <span style={{ color: T.accent }}>{p.suffix}</span>
        </div>
        {p.caption && (
          <div style={{ ...rise(f, fps, 30), fontSize: 46, color: T.accent, fontWeight: 500, marginTop: 16 }}>{p.caption}</div>
        )}
      </div>
    </Frame>
  );
};

/* ---------- 2. Quote: word-by-word reveal ---------- */
export type QuoteProps = HudProps & { text: string; who: string };
export const Quote: React.FC<QuoteProps> = (p) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = p.text.split(" ");
  return (
    <Frame {...p}>
      <div style={{ position: "absolute", left: PAD, right: PAD + 200, top: 250 }}>
        <div style={{ fontSize: 220, lineHeight: 0.6, color: T.accent, fontWeight: 700, opacity: enter(f, fps, 0) }}>“</div>
        <div style={{ fontSize: 76, fontWeight: 500, lineHeight: 1.2, marginTop: 30 }}>
          {words.map((w, i) => (
            <span key={i} style={{ opacity: interpolate(f, [8 + i * 2, 16 + i * 2], [0.12, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
              {w}{" "}
            </span>
          ))}
        </div>
        <div style={{ ...rise(f, fps, 12 + words.length * 2), fontFamily: T.mono, fontSize: 26, color: T.dim, marginTop: 44, letterSpacing: 2 }}>
          — {p.who.toUpperCase()}
        </div>
      </div>
    </Frame>
  );
};

/* ---------- 3. DocCard: source document with key rows ---------- */
export type DocCardProps = HudProps & {
  heading: string; // left headline
  sub?: string; // accent subline
  docTitle: string; // label on the card
  rows: [string, string][];
  highlight?: number; // row index to mark
};
export const DocCard: React.FC<DocCardProps> = (p) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const card = enter(f, fps, 6);
  return (
    <Frame {...p}>
      <div style={{ position: "absolute", left: PAD, top: 330, width: 700 }}>
        <div style={{ ...rise(f, fps, 0), fontSize: 72, fontWeight: 700, lineHeight: 1.08 }}>{p.heading}</div>
        {p.sub && <div style={{ ...rise(f, fps, 6), fontSize: 44, color: T.accent, marginTop: 18 }}>{p.sub}</div>}
      </div>
      <div
        style={{
          position: "absolute",
          right: PAD,
          top: 280,
          width: 860,
          background: T.paper,
          color: T.paperInk,
          padding: "40px 48px",
          boxShadow: hard(14),
          opacity: card,
          transform: `translateX(${(1 - card) * 120}px) rotate(${(1 - card) * 3 - 0.8}deg)`,
        }}
      >
        <div style={{ fontFamily: T.mono, fontSize: 20, letterSpacing: 3, borderBottom: `2px solid ${T.paperInk}`, paddingBottom: 14, marginBottom: 10 }}>
          {p.docTitle.toUpperCase()}
        </div>
        {p.rows.map(([k, v], i) => {
          const hi = i === p.highlight;
          const mark = hi ? ease(f, 30 + i * 6, 46 + i * 6) : 0;
          return (
            <div
              key={i}
              style={{
                ...rise(f, fps, 14 + i * 6, 14),
                display: "flex",
                justifyContent: "space-between",
                fontSize: 32,
                padding: "16px 12px",
                borderBottom: `1px solid ${T.paperLine}`,
                background: `linear-gradient(90deg, ${T.sun} ${mark * 100}%, transparent ${mark * 100}%)`,
                fontWeight: hi ? 700 : 400,
              }}
            >
              <span>{k}</span>
              <span style={{ fontFamily: T.mono }}>{v}</span>
            </div>
          );
        })}
      </div>
    </Frame>
  );
};

/* ---------- 4. Clipping: stacked press cuttings, one phrase marked ---------- */
export type ClippingProps = HudProps & {
  clips: { outlet: string; headline: string; mark?: string }[]; // last one is on top
};
export const Clipping: React.FC<ClippingProps> = (p) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = p.clips.length;
  return (
    <Frame {...p}>
      {p.clips.map((c, i) => {
        const e = enter(f, fps, i * 10);
        const rot = [-4, 3, -1.5, 2][i % 4];
        const top = i === n - 1;
        const markP = top ? ease(f, i * 10 + 22, i * 10 + 40) : 0;
        const parts = c.mark ? c.headline.split(c.mark) : [c.headline];
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 300 + i * 220,
              top: 210 + i * 150,
              width: 1000,
              background: T.paper,
              color: T.paperInk,
              padding: "36px 46px 44px",
              boxShadow: hard(12),
              opacity: e,
              filter: top ? "none" : "brightness(.6) saturate(.6)",
              transform: `translateY(${(1 - e) * 80}px) rotate(${rot}deg)`,
            }}
          >
            <div style={{ fontFamily: T.mono, fontSize: 18, letterSpacing: 3, color: T.paperInk, opacity: 0.6, marginBottom: 14 }}>{c.outlet.toUpperCase()}</div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 50, lineHeight: 1.15 }}>
              {parts[0]}
              {c.mark && (
                <span style={{ background: `linear-gradient(90deg, ${T.sun} ${markP * 100}%, transparent ${markP * 100}%)` }}>{c.mark}</span>
              )}
              {parts[1]}
            </div>
            <div style={{ marginTop: 22, height: 10, width: "92%", background: T.paperLine }} />
            <div style={{ marginTop: 10, height: 10, width: "70%", background: T.paperLine }} />
          </div>
        );
      })}
    </Frame>
  );
};

/* ---------- 5. BarChart: grow bars, last/selected in accent ---------- */
export type BarChartProps = HudProps & {
  title: string;
  unit?: string;
  bars: { label: string; value: number }[];
  highlight?: number; // default = last
};
export const BarChart: React.FC<BarChartProps> = (p) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const max = Math.max(...p.bars.map((b) => b.value));
  const hi = p.highlight ?? p.bars.length - 1;
  const H = 520;
  return (
    <Frame {...p}>
      <div style={{ ...rise(f, fps, 0), position: "absolute", left: PAD, top: 200, fontSize: 64, fontWeight: 700 }}>
        {p.title}
        {p.unit && <span style={{ color: T.dim, fontWeight: 400 }}>, {p.unit}</span>}
      </div>
      <div style={{ position: "absolute", left: PAD, right: PAD, bottom: 170, height: H, display: "flex", alignItems: "flex-end", gap: 48, borderBottom: `2px solid ${T.line}` }}>
        {p.bars.map((b, i) => {
          const g = enter(f, fps, 8 + i * 5, 18);
          const h = (b.value / max) * (H - 60) * g;
          const on = i === hi;
          return (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: "100%" }}>
              <div style={{ fontFamily: T.mono, fontSize: 34, fontWeight: 700, marginBottom: 12, opacity: g, color: on ? T.hot : T.ink }}>
                {b.value}
              </div>
              <div style={{ width: "100%", height: h, background: on ? T.hot : T.line, boxShadow: h > 0 ? hard(8, T.panel) : "none" }} />
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: PAD, right: PAD, bottom: 120, display: "flex", gap: 48 }}>
        {p.bars.map((b, i) => (
          <div key={i} style={{ flex: 1, textAlign: "center", fontFamily: T.mono, fontSize: 24, color: i === hi ? T.accent : T.dim }}>
            {b.label}
          </div>
        ))}
      </div>
    </Frame>
  );
};

/* ---------- 6. Timeline: line draws, milestones pop ---------- */
export type TimelineProps = HudProps & {
  title: string;
  points: { date: string; label: string }[];
  highlight?: number; // default = last
};
export const Timeline: React.FC<TimelineProps> = (p) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = p.points.length;
  const hi = p.highlight ?? n - 1;
  const x0 = PAD + 180; // room for word dates like "MONTH 1" centred on the first/last dot
  const x1 = T.W - PAD - 180;
  const y = 600;
  const draw = ease(f, 6, 6 + n * 12);
  return (
    <Frame {...p}>
      <div style={{ ...rise(f, fps, 0), position: "absolute", left: PAD, top: 240, fontSize: 72, fontWeight: 700 }}>{p.title}</div>
      <div style={{ position: "absolute", left: x0, top: y, width: (x1 - x0) * draw, height: 3, background: T.line }} />
      {p.points.map((pt, i) => {
        const x = x0 + ((x1 - x0) * i) / Math.max(1, n - 1);
        const e = enter(f, fps, 6 + i * 12);
        const on = i === hi;
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, transform: "translate(-50%, -50%)", textAlign: "center", opacity: e }}>
            <div style={{ width: on ? 34 : 24, height: on ? 34 : 24, borderRadius: 0, margin: "0 auto", background: on ? T.accent : T.ink, boxShadow: on ? `0 0 0 ${10 * e}px ${T.accent}33` : "none", transform: `scale(${e})` }} />
            <div style={{ position: "absolute", top: 50, left: "50%", transform: "translateX(-50%)", whiteSpace: "nowrap" }}>
              <div style={{ fontSize: pt.date.length > 5 ? 52 : 64, fontWeight: 700, color: on ? T.accent : T.ink }}>{pt.date}</div>
              <div style={{ fontFamily: T.mono, fontSize: 24, color: T.dim, marginTop: 6 }}>{pt.label}</div>
            </div>
          </div>
        );
      })}
    </Frame>
  );
};

/* ---------- 7. Versus: two forces pulling apart ---------- */
export type VersusProps = HudProps & {
  kicker?: string;
  left: { title: string; note?: string };
  right: { title: string; note?: string };
};
export const Versus: React.FC<VersusProps> = (p) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const l = enter(f, fps, 4);
  const r = enter(f, fps, 12);
  const col = (s: { title: string; note?: string }, c: string) => (
    <>
      <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.02, color: c }}>{s.title}</div>
      {s.note && <div style={{ fontFamily: T.mono, fontSize: 26, color: T.dim, marginTop: 24, letterSpacing: 2 }}>{s.note.toUpperCase()}</div>}
    </>
  );
  return (
    <Frame {...p}>
      {p.kicker && (
        <div style={{ ...rise(f, fps, 0), position: "absolute", left: 0, right: 0, top: 250, textAlign: "center", fontFamily: T.mono, fontSize: 28, color: T.dim, letterSpacing: 4 }}>
          {p.kicker.toUpperCase()}
        </div>
      )}
      <div style={{ position: "absolute", left: PAD, width: 700, top: 400, opacity: l, transform: `translateX(${(1 - l) * -80}px)` }}>{col(p.left, T.ink)}</div>
      <div style={{ position: "absolute", right: PAD, width: 700, top: 400, textAlign: "right", opacity: r, transform: `translateX(${(1 - r) * 80}px)` }}>{col(p.right, T.accent)}</div>
      <div style={{ position: "absolute", left: T.W / 2 - 1, top: 360, width: 2, height: 360 * ease(f, 10, 30), background: T.line }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 500, textAlign: "center", fontFamily: T.mono, fontSize: 40, color: T.dim, opacity: enter(f, fps, 18) }}>
        <span style={{ background: T.bg, padding: "0 16px" }}>vs</span>
      </div>
    </Frame>
  );
};

/* ---------- 8. Checklist: chapter roadmap, ticks in sequence ---------- */
export type ChecklistProps = HudProps & { title: string; items: string[]; active?: number };
export const Checklist: React.FC<ChecklistProps> = (p) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Frame {...p}>
      <div style={{ ...rise(f, fps, 0), position: "absolute", left: PAD, top: 200, fontFamily: T.mono, fontSize: 28, color: T.dim, letterSpacing: 3 }}>
        {p.title.toUpperCase()}
      </div>
      <div style={{ position: "absolute", left: PAD, top: 270, width: 1100 }}>
        {p.items.map((it, i) => {
          const e = enter(f, fps, 6 + i * 6);
          const on = i === p.active;
          const done = p.active !== undefined && i < p.active;
          return (
            <div key={i} style={{ ...rise(f, fps, 6 + i * 6, 16), display: "flex", alignItems: "center", gap: 32, padding: "18px 0", borderBottom: `1px solid ${T.line}` }}>
              <div style={{ fontFamily: T.mono, fontSize: 26, color: on ? T.accent : T.dim, width: 50 }}>{String(i + 1).padStart(2, "0")}</div>
              <div style={{ width: 30, height: 30, border: `2px solid ${on ? T.accent : T.dim}`, background: done ? T.dim : on ? T.accent : "transparent", transform: `scale(${e})` }} />
              <div style={{ fontSize: 54, fontWeight: on ? 700 : 500, color: on ? T.ink : done ? T.dim : T.ink }}>{it}</div>
            </div>
          );
        })}
      </div>
    </Frame>
  );
};

/* ---------- 9. ChapterTitle: number + title + clock jump ---------- */
export type ChapterTitleProps = HudProps & { num: number; title: string; sub?: string };
export const ChapterTitle: React.FC<ChapterTitleProps> = (p) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const line = ease(f, 4, 26);
  return (
    <Frame {...p} chapter={undefined}>
      <div style={{ position: "absolute", left: PAD, top: 330 }}>
        <div style={{ ...rise(f, fps, 0), fontFamily: T.mono, fontSize: 34, color: T.accent, letterSpacing: 6 }}>
          CHAPTER {String(p.num).padStart(2, "0")}
        </div>
        <div style={{ height: 4, width: 600 * line, background: T.accent, margin: "28px 0 36px" }} />
        <div style={{ ...rise(f, fps, 8), fontSize: 150, fontWeight: 700, lineHeight: 1, letterSpacing: -4 }}>{p.title}</div>
        {p.sub && <div style={{ ...rise(f, fps, 16), fontSize: 46, color: T.dim, marginTop: 28 }}>{p.sub}</div>}
      </div>
    </Frame>
  );
};
