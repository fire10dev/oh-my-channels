import { loadFont as loadSans } from "@remotion/google-fonts/SpaceMono";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { interpolate, spring, Easing } from "remotion";

const sans = loadSans("normal", { weights: ["400", "700"], subsets: ["latin"] });
const mono = loadMono("normal", { weights: ["400", "700"], subsets: ["latin"] });

/** Scenario Lab design system = fire10.dev "Retro Terminal", Forest Phosphor (dark).
 *  Same tokens as BBSnap/RetroTimer/YTHub Theme.swift. Rules: monospace everywhere,
 *  square corners, hard offset shadow (solid block, no blur). */
export const T = {
  W: 1920,
  H: 1080,
  fps: 30,
  bg: "#0E2A22", // paper
  panel: "#081D17", // paperDeep
  line: "#1D5445",
  ink: "#F2ECDD",
  dim: "#A7BCAC", // muted
  accent: "#C9E36C", // phosphor green: HUD, highlights, "now"
  hot: "#D96C4B", // coral: danger, targets, strikes
  sun: "#E9B949", // marker yellow on paper
  paper: "#F5F0E5", // Warm Paper cards
  paperInk: "#18362D",
  paperLine: "#CFC4AE",
  sans: sans.fontFamily, // Space Mono: headings, numbers
  mono: mono.fontFamily, // JetBrains Mono: labels, HUD
} as const;

/** 0→1 entrance spring that starts at `delay` frames. */
export const enter = (frame: number, fps: number, delay = 0, damping = 200) =>
  spring({ frame: frame - delay, fps, config: { damping }, durationInFrames: 24 });

/** Fade + rise style for an element entering at `delay`. */
export const rise = (frame: number, fps: number, delay = 0, dist = 28) => {
  const p = enter(frame, fps, delay);
  return { opacity: p, transform: `translateY(${(1 - p) * dist}px)` };
};

export const ease = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 0, 0.2, 1),
  });

/** Retro Terminal hard offset shadow: a solid block behind the element. */
export const hard = (d = 12, c: string = "#081D17") => `${d}px ${d}px 0 ${c}`;
