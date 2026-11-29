// Lô 2 "Vườn Màu Nước": 10 video nhạc không lời. Thời lượng lấy từ wcDurations.json.
import type { WcCfg } from "./WcSong";
import DUR from "./wcDurations.json";
const W = { pink: "#F9D3DE", blue: "#CFE6F2", green: "#D8EDC8", yellow: "#FFF0C2", lilac: "#E6DAF7", peach: "#FFDCCB" };
const mk = (id: string, bpm: number, hero: WcCfg["hero"], pairs: WcCfg["pairs"], wash: WcCfg["wash"]): WcCfg =>
  ({ id, audio: `wc/${id}.wav`, bpm, seconds: (DUR as Record<string, number>)[id] ?? 180, hero, pairs, wash });
export const WC_VIDEOS: WcCfg[] = [
  mk("w01", 120, "dragon", ["star", "chom", "mang"], [W.pink, W.blue, W.green]),
  mk("w02", 118, "star", ["chom", "mang", "cam"], [W.yellow, W.lilac, W.green]),
  mk("w03", 122, "chom", ["mang", "cam", "dua"], [W.peach, W.blue, W.green]),
  mk("w04", 116, "mang", ["star", "dua", "chom"], [W.lilac, W.yellow, W.green]),
  mk("w05", 124, "cam", ["dragon", "star", "mang"], [W.peach, W.pink, W.green]),
  mk("w06", 120, "dua", ["cam", "chom", "star"], [W.green, W.peach, W.blue]),
  mk("w07", 110, "dragon", ["cam", "dua", "mang"], [W.pink, W.yellow, W.green]),
  mk("w08", 126, "star", ["dragon", "dua", "chom"], [W.yellow, W.blue, W.green]),
  mk("w09", 112, "chom", ["star", "cam", "dragon"], [W.peach, W.lilac, W.green]),
  mk("w10", 100, "mang", ["dua", "dragon", "cam"], [W.lilac, W.blue, W.green]),
];
