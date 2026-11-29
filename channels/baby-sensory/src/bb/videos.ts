// 10 bài đầu (note MEGABRAIN ai-video/research/baby-sensory-first-10-videos-2026-11.md).
// Mốc thời gian tính theo tỉ lệ độ dài bài (S) vì lời do ACE-Step tự xếp.
import type { Actor, SongCfg } from "./Song";
import DUR from "./durations.json";

const L = 470, C = 960, R = 1450, BIG = 640, MID = 480, SM = 380;
const A = (who: string, x: number, size: number, inS: number, motion: Actor["motion"], extra: Partial<Actor> = {}): Actor => ({ who, x, size, in: inS, motion, ...extra });

const mk = (id: string, bpm: number, accents: SongCfg["accents"], actors: (S: number) => Actor[]): SongCfg => {
  const S = (DUR as Record<string, number>)[id] ?? 170;
  return { id, audio: `bb/${id}.wav`, bpm, seconds: S, accents, actors: actors(S) };
};

export const VIDEOS: SongCfg[] = [
  mk("v01", 100, ["zzz", "bell"], (S) => [
    A("giot-blue", L, MID, 0.5, ["bounce"]),
    A("thanhlong", C + 60, BIG, 4, ["sleep", "wake", "bounce"], { switchAt: [S * 0.46, S * 0.47] }),
    A("dau", R + 40, MID, S * 0.66, ["bounce"], { phase: 0.5 }),
  ]),
  mk("v02", 88, ["stars", "glow"], (S) => [
    A("giot-pink", C, BIG, 0.5, ["sway"]),
    A("chuoi", L - 40, MID, S * 0.3, ["sway"], { phase: 0.5 }),
    A("dau", R + 40, MID, S * 0.55, ["sway"], { phase: 1 }),
  ]),
  mk("v03", 96, ["leaf"], (S) => [
    A("giot-yellow", 330, SM, 0.5, ["bounce"]),
    A("chuoi", 1420, 560, 2, ["peek", "bounce"], { switchAt: [S * 0.9] }),
    A("thanhlong", 790, 540, S * 0.64, ["bounce"], { phase: 0.5 }),
  ]),
  mk("v04", 108, ["cake"], (S) => [
    A("dau", 420, BIG, 0.5, ["bounce"]),
    A("chuoi", 1480, MID, S * 0.3, ["bounce"], { phase: 0.5 }),
    A("giot-yellow", 1740, 320, S * 0.6, ["bounce"]),
  ]),
  mk("v05", 92, ["waves"], (S) => [
    A("cam", C, BIG, 0.5, ["bob"]),
    A("giot-blue", L - 40, MID, S * 0.3, ["bob"]),
    A("chuoi", R + 40, MID, S * 0.55, ["bob"]),
  ]),
  mk("v06", 116, ["rings"], (S) => [
    A("giot-pink", C, 560, 0.5, ["bounce"]),
    A("dau", L - 40, MID, S * 0.06, ["grey", "bounce"], { switchAt: [S * 0.12], out: S * 0.3 }),
    A("chuoi", R + 40, MID, S * 0.27, ["grey", "sway"], { switchAt: [S * 0.33], out: S * 0.5 }),
    A("cam", L - 40, MID, S * 0.48, ["grey", "spin"], { switchAt: [S * 0.54], out: S * 0.72 }),
    A("thanhlong", R + 40, MID, S * 0.68, ["grey", "bounce"], { switchAt: [S * 0.74] }),
    A("dau", 200, SM, S * 0.86, ["bounce"], { phase: 0.5 }),
    A("chuoi", 1720, SM, S * 0.86, ["bounce"], { phase: 0.5 }),
  ]),
  mk("v07", 100, ["bush"], (S) => [
    A("vietquat", C, 500, 0.5, ["orbit"], { phase: 0 }),
    A("vietquat", C, 500, 3, ["orbit"], { phase: 1 / 3 }),
    A("vietquat", C, 500, 5.5, ["orbit"], { phase: 2 / 3 }),
    A("giot-blue", 1700, 320, S * 0.82, ["bounce"]),
  ]),
  mk("v08", 120, ["rings"], (S) => [
    A("dau", C, BIG, 0.5, ["high"]),
    A("giot-yellow", 380, SM, S * 0.1, ["bounce"], { phase: 0.5 }),
    A("vietquat", 1540, SM, S * 0.35, ["bounce"], { phase: 0.5 }),
  ]),
  mk("v09", 110, ["rings"], (S) => [
    A("duahau", C, BIG, 0.5, ["fall"]),
    A("giot-pink", L - 40, MID, 2, ["fall"]),
    A("cam", R + 40, MID, S * 0.2, ["fall"]),
  ]),
  mk("v10", 98, ["stars", "moon"], (S) => [
    A("giot-purple", C, 520, 0.5, ["wave", "sleep"], { switchAt: [S * 0.82] }),
    A("dau", L - 60, MID, S * 0.04, ["wave"], { out: S * 0.29 }),
    A("chuoi", R + 60, MID, S * 0.04, ["wave"], { out: S * 0.29, phase: 0.5 }),
    A("thanhlong", L - 60, MID, S * 0.3, ["wave"], { out: S * 0.54 }),
    A("cam", R + 60, MID, S * 0.3, ["wave"], { out: S * 0.54, phase: 0.5 }),
    A("vietquat", L - 60, MID, S * 0.55, ["wave"], { out: S * 0.79 }),
    A("duahau", R + 60, MID, S * 0.55, ["wave"], { out: S * 0.79, phase: 0.5 }),
  ]),
];
