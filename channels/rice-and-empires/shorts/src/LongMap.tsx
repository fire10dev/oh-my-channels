// Animated antique-style map of the Red River region (schematic coastline, not a modern political map: no modern borders).
// World coords: x = (lon − 100) · 100, y = (26 − lat) · 100. Each state = camera + layers that draw/fade in.
import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {BRAND} from './Brand';

const P = (lon: number, lat: number): [number, number] => [(lon - 100) * 100, (26 - lat) * 100];
const path = (pts: [number, number][]) => pts.map(([lo, la], i) => `${i ? 'L' : 'M'}${P(lo, la).join(',')}`).join(' ');
const smooth = (pts: [number, number][]) => {
  const q = pts.map(([lo, la]) => P(lo, la));
  let d = `M${q[0].join(',')}`;
  for (let i = 1; i < q.length; i++) {
    const [x0, y0] = q[i - 1];
    const [x1, y1] = q[i];
    d += ` Q${x0},${y0} ${(x0 + x1) / 2},${(y0 + y1) / 2}`;
  }
  return d + ` L${q[q.length - 1].join(',')}`;
};

// Mainland coast, Guangzhou → Gulf of Tonkin → central coast → Mekong → Gulf of Thailand (approximate).
const COAST: [number, number][] = [
  [118, 24.5], [116.5, 23.0], [114.5, 22.5], [113.6, 22.2], [112.5, 21.8], [111.2, 21.5], [110.4, 21.2], [110.2, 20.4], [109.9, 20.4],
  [109.7, 21.4], [108.6, 21.7], [107.8, 21.5], [107.2, 21.2], [106.8, 20.9], [106.5, 20.4], [106.1, 19.9], [105.8, 19.3], [105.7, 18.8],
  [106.2, 18.1], [106.6, 17.5], [107.2, 16.8], [108.2, 16.1], [108.8, 15.3], [109.2, 13.9], [109.3, 12.6], [109.2, 11.6], [108.7, 11.1],
  [107.6, 10.5], [106.8, 10.2], [106.4, 9.6], [105.4, 8.8], [104.9, 8.6], [104.8, 9.6], [104.6, 10.3], [103.9, 10.6], [103.3, 10.6],
  [102.9, 11.7], [102.3, 12.2], [101.2, 12.7], [100.9, 13.4], [100.0, 13.5],
];
const LAND = path([[100, 26.5], [118, 26.5], ...COAST, [100, 13.5]]) + ' Z';
const HAINAN = path([[108.6, 19.2], [109.4, 18.3], [110.4, 18.6], [111.0, 19.6], [110.6, 20.1], [109.7, 20.1], [108.7, 19.6]]) + ' Z';
// West mainland + Malay peninsula (fill reaches lon 100.3 to hide LAND's closing edge at lon 100), Sumatra, Borneo — rough, for wide sea views.
const WEST_COAST: [number, number][] = [
  [100, 13.5], [99.8, 11.8], [99.2, 10.5], [99.3, 9.1], [100.6, 7.2], [101.3, 6.9], [102.2, 6.1], [103.3, 3.8], [103.8, 1.3], [103.4, 1.25],
  [102.25, 2.2], [101.4, 3.0], [100.3, 5.4], [98.3, 7.9], [98.5, 10], [98.6, 12.4], [97.6, 16.5], [96.2, 16.8], [94.5, 16.0], [94.0, 19.0], [92.3, 20.8], [88, 22.5],
];
const WEST_FILL = path([[88, 26.5], [100.3, 26.5], [100.3, 13.6], ...WEST_COAST, [88, 26.5]]) + ' Z';
const SUMATRA = path([[95.3, 5.6], [97.5, 5.2], [98.7, 3.7], [100.4, 2.2], [101.5, 1.7], [103.4, 0.8], [104.4, -1.5], [106.0, -3.3], [106, -5.8], [104.6, -5.9], [102.3, -4.0], [100.4, -1.0], [98.8, 1.7], [97.2, 3.3], [95.2, 5.2]]) + ' Z';
const BORNEO = path([[109.0, 1.8], [109.6, 2.1], [111.4, 2.6], [113.0, 3.2], [114.0, 4.6], [115.4, 5.3], [116.8, 7.0], [117.7, 6.0], [119.2, 5.1], [118.0, 4.3], [117.8, 1.0], [116.6, -1.5], [116.4, -3.8], [114.5, -4.0], [111.8, -3.4], [110.2, -2.9], [109.6, -1.0], [109.0, 0.5]]) + ' Z';
// Dotted sea routes (drawn progressively).
const SEA_ROUTES: Record<string, [number, number][][]> = {
  sea_route: [[[113.3, 22.6], [112.5, 20.5], [110.8, 17.5], [109.8, 15.6], [109.9, 13.5], [109.7, 11.5], [108.9, 10.0], [107.2, 8.0], [104.6, 3.5], [104.0, 1.0], [102.6, 1.9], [100.7, 3.7], [98.6, 5.8], [95.5, 6.3], [91.5, 7.2]]],
};
// Frontier ticks across the coast: [lon at coast, lat, label, reveal at].
const FRONTS: Record<string, [number, number, string, number][]> = {
  southward_1069_1832: [
    [106.5, 17.6, '1069', 0.08], [107.5, 16.6, '1306', 0.2], [109.25, 13.6, '1471', 0.34], [109.3, 13.0, 'c. 1611', 0.48],
    [109.2, 12.15, '1653', 0.6], [109.0, 11.35, '1690s', 0.72], [108.4, 10.95, '1832', 0.86],
  ],
};
const RED_RIVER: [number, number][] = [[101.9, 24.6], [102.8, 23.6], [103.9, 22.6], [104.4, 22.2], [104.9, 21.7], [105.4, 21.3], [105.85, 21.03], [106.05, 20.65], [106.6, 20.25]];
const BACH_DANG: [number, number][] = [[106.3, 21.15], [106.55, 21.0], [106.75, 20.92], [106.85, 20.8]];

// ── Wide East Asia layer (L007+, generic): schematic north China coast, Korea, Taiwan, Japan, Ryukyu. Only drawn for WIDE states.
const N_COAST: [number, number][] = [
  [118, 24.5], [119.6, 26.3], [120.6, 28.0], [121.9, 29.9], [121.0, 31.0], [121.8, 31.7], [120.4, 33.5], [119.2, 35.0], [120.4, 36.2],
  [122.5, 37.2], [120.8, 37.8], [118.9, 37.4], [117.8, 38.4], [118.8, 39.2], [121.0, 40.8], [122.2, 40.5], [121.2, 39.0], [123.5, 39.9],
  [124.3, 39.9], [125.2, 39.0], [125.4, 38.0], [126.5, 37.5], [126.3, 36.0], [126.4, 34.6], [127.6, 34.7], [128.8, 35.1], [129.4, 35.6],
  [129.4, 37.0], [128.5, 38.5], [127.6, 39.8], [128.9, 40.8], [129.8, 41.6], [130.7, 42.4],
];
const NORTH_FILL = path([[100.3, 24.0], [118, 24.0], ...N_COAST, [131.5, 48], [86, 48], [86, 13.6], [100.3, 13.6]]) + ' Z';
const N_COAST_D = path(N_COAST);
const TAIWAN = path([[120.1, 23.0], [120.8, 22.0], [121.5, 22.9], [121.9, 24.9], [121.5, 25.3], [120.7, 24.6]]) + ' Z';
const JAPAN = path([[129.7, 33.2], [130.9, 31.3], [131.8, 32.6], [131.5, 33.9], [133.5, 34.4], [135.2, 33.8], [136.9, 34.6], [139.8, 35.0],
  [140.9, 36.5], [141.9, 39.5], [141.4, 41.4], [140.0, 40.8], [139.6, 38.6], [137.2, 36.9], [135.9, 35.6], [133.0, 35.5], [131.0, 34.4]]) + ' Z';
const RYUKYU: [number, number][] = [[127.8, 26.4], [128.3, 26.8], [129.5, 28.3], [124.2, 24.4], [125.3, 24.8]];
const WIDE: Record<string, boolean> = {asia_tributaries: true, tribute_route: true, qin_south_214: true};
// Dotted overland routes (drawn progressively): Thăng Long → Lạng Sơn → Nanning → Guilin → Wuchang → Beijing (schematic).
const ROUTES: Record<string, [number, number][]> = {
  tribute_route: [[105.85, 21.03], [106.76, 21.85], [108.37, 22.82], [110.3, 25.27], [112.9, 28.2], [114.3, 30.6], [114.5, 34.8], [116.4, 39.9]],
};

type Cam = {lon: number; lat: number; w: number};
const CAMS: Record<string, [Cam, Cam]> = {
  draw: [{lon: 104.6, lat: 22.2, w: 640}, {lon: 105.6, lat: 21.0, w: 520}],
  nanyue: [{lon: 109.6, lat: 22.4, w: 1350}, {lon: 109.0, lat: 22.0, w: 1250}],
  han: [{lon: 106.3, lat: 19.6, w: 820}, {lon: 106.4, lat: 19.0, w: 900}],
  south: [{lon: 106.4, lat: 17.5, w: 1250}, {lon: 106.0, lat: 15.2, w: 1400}],
  annan: [{lon: 105.85, lat: 21.0, w: 520}, {lon: 105.85, lat: 21.0, w: 380}],
  nanzhao: [{lon: 103.2, lat: 23.3, w: 950}, {lon: 103.8, lat: 22.6, w: 900}],
  southernhan: [{lon: 109.6, lat: 22.2, w: 1350}, {lon: 109.2, lat: 21.9, w: 1250}],
  bachdang: [{lon: 106.9, lat: 20.8, w: 380}, {lon: 106.7, lat: 20.95, w: 260}],
  full: [{lon: 106.6, lat: 18.0, w: 1800}, {lon: 106.4, lat: 17.4, w: 2000}],
  song_lie: [{lon: 107.4, lat: 22.0, w: 950}, {lon: 107.2, lat: 21.9, w: 820}],
  asia_tributaries: [{lon: 114.0, lat: 31.0, w: 3900}, {lon: 114.5, lat: 31.6, w: 3600}],
  tribute_route: [{lon: 107.5, lat: 22.8, w: 1300}, {lon: 112.0, lat: 31.4, w: 3700}],
  champa_regions: [{lon: 107.4, lat: 15.6, w: 900}, {lon: 107.4, lat: 13.2, w: 900}],
  southward_1069_1832: [{lon: 106.3, lat: 18.6, w: 1100}, {lon: 106.6, lat: 13.6, w: 1300}],
  sea_route: [{lon: 108.6, lat: 15.8, w: 1500}, {lon: 105.6, lat: 10.0, w: 2800}],
  // L009 Nanyue
  qin_south_214: [{lon: 111.0, lat: 25.6, w: 1700}, {lon: 110.4, lat: 23.9, w: 1400}],
  nanyue_max: [{lon: 110.2, lat: 22.8, w: 1450}, {lon: 108.8, lat: 22.0, w: 1500}],
  han_nine_111: [{lon: 109.8, lat: 21.2, w: 1450}, {lon: 108.6, lat: 19.6, w: 1750}],
  two_claims: [{lon: 109.6, lat: 22.6, w: 1450}, {lon: 109.4, lat: 22.8, w: 1350}],
  ming_invasion: [{lon: 105.6, lat: 23.0, w: 1250}, {lon: 105.9, lat: 22.0, w: 1000}],
  ming_1407: [{lon: 106.0, lat: 20.6, w: 900}, {lon: 106.0, lat: 20.4, w: 780}],
  lamson: [{lon: 105.6, lat: 20.3, w: 700}, {lon: 105.5, lat: 19.6, w: 820}],
  dongquan_siege: [{lon: 105.85, lat: 21.03, w: 520}, {lon: 105.85, lat: 21.03, w: 360}],
  chilang_1427: [{lon: 106.6, lat: 22.2, w: 560}, {lon: 106.4, lat: 21.6, w: 460}],
  // L006 (1771–1789): reusable early-modern states
  divided_1770: [{lon: 106.6, lat: 18.9, w: 1500}, {lon: 106.6, lat: 18.6, w: 1600}],
  tayson_1771: [{lon: 108.4, lat: 14.6, w: 900}, {lon: 108.6, lat: 14.0, w: 700}],
  tayson_march: [{lon: 106.6, lat: 18.4, w: 1100}, {lon: 106.2, lat: 19.6, w: 900}],
  qing_1788: [{lon: 106.0, lat: 22.6, w: 900}, {lon: 105.6, lat: 22.1, w: 780}],
  dongda_1789: [{lon: 105.86, lat: 20.98, w: 70}, {lon: 105.85, lat: 20.97, w: 52}],
};

type Lbl = {lon: number; lat: number; t: string; big?: boolean; color?: string; at?: number};
const LABELS: Record<string, Lbl[]> = {
  // L009 Nanyue. Diacritics → small labels (Cinzel has no Vietnamese glyphs). Qin Xiang commandery location is debated → placed only roughly (west Guangxi).
  qin_south_214: [{lon: 111.6, lat: 28.0, t: 'QIN ARMIES', big: true, color: BRAND.vermilion, at: 0.05}, {lon: 113.26, lat: 23.13, t: 'NANHAI', big: true, at: 0.55},
    {lon: 109.9, lat: 23.6, t: 'GUILIN', big: true, at: 0.62}, {lon: 107.2, lat: 22.9, t: 'XIANG', big: true, at: 0.69}],
  nanyue_max: [{lon: 113.26, lat: 23.13, t: 'Panyu', big: true, color: BRAND.vermilion, at: 0.05}, {lon: 112.6, lat: 24.4, t: 'NANYUE', big: true, color: BRAND.vermilion, at: 0.1},
    {lon: 108.4, lat: 23.8, t: 'WESTERN OU', big: true, at: 0.4}, {lon: 105.85, lat: 21.03, t: 'Luo (Lạc?)', at: 0.6}],
  han_nine_111: [{lon: 113.26, lat: 23.13, t: 'Nanhai', at: 0.05}, {lon: 111.3, lat: 23.5, t: 'Cangwu', at: 0.1}, {lon: 109.6, lat: 23.1, t: 'Yulin', at: 0.15},
    {lon: 109.2, lat: 21.7, t: 'Hepu', at: 0.2}, {lon: 110.3, lat: 19.95, t: 'Zhuya', at: 0.25}, {lon: 109.3, lat: 19.4, t: "Dan'er", at: 0.3},
    {lon: 105.85, lat: 21.03, t: 'JIAOZHI', big: true, color: BRAND.vermilion, at: 0.45}, {lon: 105.7, lat: 19.8, t: 'JIUZHEN', big: true, color: BRAND.vermilion, at: 0.55},
    {lon: 107.2, lat: 16.7, t: 'RINAN', big: true, color: BRAND.vermilion, at: 0.65}],
  two_claims: [{lon: 109.4, lat: 22.2, t: 'Ancient Nanyue', color: BRAND.vermilion, at: 0.05}, {lon: 112.4, lat: 25.6, t: 'QING CHINA', big: true, at: 0.25},
    {lon: 113.26, lat: 23.13, t: 'Guangdong', at: 0.35}, {lon: 108.4, lat: 24.0, t: 'Guangxi', at: 0.4}, {lon: 105.85, lat: 21.03, t: 'Nguyễn kingdom', at: 0.6}],
  draw: [{lon: 104.2, lat: 21.75, t: 'Red River', at: 0.35}, {lon: 105.78, lat: 19.83, t: 'Đông Sơn', at: 0.6}],
  nanyue: [{lon: 113.26, lat: 23.13, t: 'Panyu (Guangzhou)', big: true, at: 0.1}, {lon: 108.4, lat: 23.7, t: 'NANYUE', big: true, color: BRAND.vermilion, at: 0.5}, {lon: 105.85, lat: 21.03, t: 'Red River delta', at: 0.7}],
  han: [{lon: 105.85, lat: 21.03, t: 'Jiaozhi', big: true, at: 0.15}, {lon: 105.7, lat: 19.8, t: 'Jiuzhen', big: true, at: 0.35}, {lon: 107.2, lat: 16.7, t: 'Rinan', big: true, at: 0.55}],
  south: [{lon: 105.85, lat: 21.03, t: 'Han commanderies', color: BRAND.vermilion, at: 0.1}, {lon: 108.3, lat: 14.5, t: 'Linyi → Champa (later)', big: true, at: 0.4}, {lon: 105.6, lat: 10.4, t: 'Funan', big: true, at: 0.6}],
  annan: [{lon: 105.85, lat: 21.03, t: 'Annan seat (near today’s Hanoi)', big: true, at: 0.2}],
  nanzhao: [{lon: 100.4, lat: 25.3, t: 'NANZHAO (Yunnan)', big: true, color: BRAND.vermilion, at: 0.05}, {lon: 105.85, lat: 21.03, t: 'Annan', big: true, at: 0.6}],
  southernhan: [{lon: 113.26, lat: 23.13, t: 'SOUTHERN HAN', big: true, color: BRAND.vermilion, at: 0.1}, {lon: 105.85, lat: 21.03, t: 'Jinghai / Tĩnh Hải', big: true, at: 0.5}],
  bachdang: [{lon: 106.55, lat: 21.12, t: 'Bạch Đằng River', big: true, at: 0.15}, {lon: 107.15, lat: 20.55, t: 'Southern Han fleet', color: BRAND.vermilion, at: 0.45}],
  song_lie: [{lon: 105.85, lat: 21.03, t: 'Thăng Long', big: true, at: 0.05}, {lon: 108.37, lat: 22.82, t: 'Yongzhou (Nanning)', big: true, color: BRAND.vermilion, at: 0.55},
    {lon: 108.62, lat: 21.95, t: 'Qinzhou', color: BRAND.vermilion, at: 0.45}, {lon: 109.2, lat: 21.66, t: 'Lianzhou', color: BRAND.vermilion, at: 0.5}],
  asia_tributaries: [{lon: 116.4, lat: 39.9, t: 'CHINESE COURT', big: true, color: BRAND.vermilion, at: 0.05}, {lon: 127.0, lat: 37.6, t: 'KOREA', big: true, at: 0.3},
    {lon: 127.8, lat: 26.3, t: 'RYUKYU', big: true, at: 0.45}, {lon: 105.6, lat: 22.4, t: 'VIETNAM', big: true, at: 0.6}],
  tribute_route: [{lon: 105.85, lat: 21.03, t: 'Thăng Long', big: true, at: 0.02}, {lon: 106.76, lat: 21.85, t: 'Lạng Sơn', at: 0.15}, {lon: 108.37, lat: 22.82, t: 'Nanning', at: 0.28},
    {lon: 116.4, lat: 39.9, t: 'Beijing', big: true, color: BRAND.vermilion, at: 0.85}],
  champa_regions: [
    {lon: 106.4, lat: 17.4, t: 'Đại Việt (north)', color: BRAND.vermilion, at: 0.05}, {lon: 108.25, lat: 15.6, t: 'INDRAPURA', big: true, at: 0.15},
    {lon: 109.05, lat: 13.9, t: 'VIJAYA', big: true, at: 0.32}, {lon: 109.19, lat: 12.27, t: 'KAUTHARA', big: true, at: 0.49},
    {lon: 108.99, lat: 11.57, t: 'PANDURANGA', big: true, at: 0.66}, {lon: 104.6, lat: 13.41, t: 'Angkor (Khmer)', at: 0.6},
  ],
  southward_1069_1832: [{lon: 105.85, lat: 21.03, t: 'Thăng Long', big: true, color: BRAND.vermilion, at: 0.02}, {lon: 108.99, lat: 11.57, t: 'Panduranga', at: 0.7}],
  sea_route: [
    {lon: 113.26, lat: 23.13, t: 'SONG CHINA', big: true, color: BRAND.vermilion, at: 0.05}, {lon: 108.35, lat: 15.95, t: 'Champa ports', big: true, at: 0.25},
    {lon: 100.9, lat: 2.6, t: 'Strait of Malacca', at: 0.6}, {lon: 92.2, lat: 8.2, t: 'to the Indian Ocean', big: true, at: 0.85},
  ],
  full: [{lon: 105.85, lat: 21.03, t: 'Red River region', big: true, color: BRAND.vermilion, at: 0.15}, {lon: 108.3, lat: 14.2, t: 'Champa', at: 0.45}, {lon: 105.2, lat: 12.6, t: 'Funan / Khmer lands', at: 0.6}],
  ming_invasion: [{lon: 108.3, lat: 22.8, t: 'Guangxi', big: true, color: BRAND.vermilion, at: 0.05}, {lon: 102.7, lat: 25.0, t: 'Yunnan', big: true, color: BRAND.vermilion, at: 0.05}, {lon: 105.85, lat: 21.03, t: 'Đông Đô (Thăng Long)', at: 0.7}],
  ming_1407: [{lon: 105.85, lat: 21.03, t: 'Đông Quan', at: 0.15}, {lon: 106.6, lat: 20.0, t: 'JIAOZHI', big: true, color: BRAND.vermilion, at: 0.4}],
  lamson: [{lon: 105.85, lat: 21.03, t: 'Đông Quan', at: 0.1}, {lon: 105.6, lat: 20.08, t: 'Tây Đô', at: 0.25}, {lon: 105.4, lat: 19.92, t: 'Lam Sơn', big: true, color: BRAND.vermilion, at: 0.45}, {lon: 105.68, lat: 18.67, t: 'Nghệ An', at: 0.65}],
  dongquan_siege: [{lon: 105.85, lat: 21.03, t: 'Đông Quan', big: true, color: BRAND.vermilion, at: 0.15}],
  chilang_1427: [{lon: 106.76, lat: 21.85, t: 'Lạng Sơn', at: 0.05}, {lon: 106.58, lat: 21.62, t: 'Chi Lăng', big: true, color: BRAND.vermilion, at: 0.45}, {lon: 106.2, lat: 21.27, t: 'Xương Giang', at: 0.65}, {lon: 105.85, lat: 21.03, t: 'Đông Quan', at: 0.8}],
  divided_1770: [{lon: 105.85, lat: 21.03, t: 'Thăng Long · TRỊNH', big: true, at: 0.1}, {lon: 107.58, lat: 16.47, t: 'Phú Xuân · NGUYỄN', big: true, at: 0.3}, {lon: 106.5, lat: 17.95, t: 'Gianh River', color: BRAND.vermilion, at: 0.55}],
  tayson_1771: [{lon: 108.85, lat: 13.95, t: 'Tây Sơn', big: true, color: BRAND.vermilion, at: 0.15}, {lon: 109.22, lat: 13.77, t: 'Quy Nhơn', at: 0.45}, {lon: 107.58, lat: 16.47, t: 'Phú Xuân', at: 0.6}],
  tayson_march: [{lon: 107.58, lat: 16.47, t: 'Phú Xuân', big: true, at: 0.05}, {lon: 105.68, lat: 18.67, t: 'Nghệ An', at: 0.35}, {lon: 105.9, lat: 20.15, t: 'Tam Điệp', at: 0.55}, {lon: 105.85, lat: 21.03, t: 'Thăng Long', big: true, color: BRAND.vermilion, at: 0.7}],
  qing_1788: [{lon: 106.85, lat: 22.34, t: 'Guangxi', big: true, color: BRAND.vermilion, at: 0.05}, {lon: 103.2, lat: 23.6, t: 'Yunnan', big: true, color: BRAND.vermilion, at: 0.15}, {lon: 106.73, lat: 21.97, t: 'Border pass', at: 0.4}, {lon: 105.85, lat: 21.03, t: 'Thăng Long', big: true, at: 0.65}],
  dongda_1789: [{lon: 105.875, lat: 20.87, t: 'Hà Hồi', at: 0.15}, {lon: 105.84, lat: 20.925, t: 'Ngọc Hồi', big: true, color: BRAND.vermilion, at: 0.35}, {lon: 105.82, lat: 21.01, t: 'Đống Đa', big: true, color: BRAND.vermilion, at: 0.55}, {lon: 105.855, lat: 21.035, t: 'Thăng Long', at: 0.7}],
};
// Arrows (from → to), drawn as brush strokes.
const ARROWS: Record<string, [number, number][][]> = {
  qin_south_214: [[[112.9, 28.4], [112.7, 26.3], [113.0, 24.5], [113.2, 23.3]], [[110.6, 28.0], [110.3, 26.0], [110.0, 23.8]], [[109.0, 27.6], [108.4, 25.4], [107.4, 23.1]]],
  nanyue_max: [[[112.8, 23.0], [110.6, 23.5], [108.8, 23.6]], [[112.8, 22.9], [110.0, 22.4], [107.5, 21.6], [106.1, 21.1]]],
  nanyue: [[[112.8, 22.9], [110.0, 22.6], [107.2, 21.6], [106.1, 21.1]]],
  nanzhao: [[[100.6, 25.1], [102.4, 23.9], [104.3, 22.3], [105.6, 21.2]]],
  southernhan: [[[112.8, 22.8], [110.6, 21.0], [108.2, 20.6], [107.0, 20.8]]],
  bachdang: [[[107.6, 20.35], [107.2, 20.6], [106.9, 20.85]]],
  song_lie: [[[105.9, 21.1], [106.9, 21.6], [108.3, 22.7]], [[106.2, 20.9], [107.6, 21.3], [108.6, 21.9]]],
  asia_tributaries: [[[126.8, 37.4], [122.0, 39.0], [116.9, 39.8]], [[127.6, 26.4], [122.0, 30.0], [117.0, 39.4]], [[106.2, 21.3], [111.0, 30.0], [116.0, 39.4]]],
  southward_1069_1832: [[[105.9, 20.6], [106.3, 18.6], [107.6, 16.4], [108.6, 14.6], [108.7, 12.6], [108.4, 11.3]]],
  ming_invasion: [[[108.3, 22.8], [107.3, 22.3], [106.7, 21.8], [106.0, 21.1]], [[102.7, 25.0], [103.6, 23.3], [104.8, 21.8], [105.7, 21.1]]],
  chilang_1427: [[[106.85, 22.05], [106.76, 21.85], [106.6, 21.66]]],
  tayson_1771: [[[108.85, 13.95], [108.6, 15.2], [107.7, 16.4]]],
  tayson_march: [[[107.58, 16.47], [106.5, 17.6], [105.75, 18.6], [105.75, 19.8], [105.9, 20.15], [105.85, 21.0]]],
  qing_1788: [[[106.85, 22.4], [106.73, 21.97], [106.3, 21.5], [105.9, 21.1]], [[103.0, 23.6], [104.2, 22.6], [105.2, 21.8]]],
  dongda_1789: [[[105.88, 20.8], [105.875, 20.87], [105.84, 20.925], [105.845, 21.0]], [[105.78, 20.9], [105.8, 20.97], [105.82, 21.005]]],
};
// Siege rings: [lon, lat, radius°], dashed, pulsing.
const RINGS: Record<string, [number, number, number][]> = {
  dongquan_siege: [[105.85, 21.03, 0.32]],
  lamson: [[105.4, 19.92, 0.25]],
};
// Tinted zones: [lon, lat, radius°]
const ZONES: Record<string, [number, number, number][]> = {
  qin_south_214: [[113.0, 23.4, 1.5], [110.0, 23.8, 1.5], [107.4, 22.9, 1.3]],
  nanyue_max: [[112.3, 23.3, 2.2], [108.9, 23.3, 1.8], [105.9, 21.0, 1.3]],
  han_nine_111: [[105.9, 21.0, 1.1], [105.7, 19.8, 0.9], [107.0, 17.0, 1.0]],
  two_claims: [[112.4, 23.3, 2.1], [108.9, 23.2, 1.9], [105.9, 21.0, 1.3]],
  nanyue: [[112.0, 23.2, 2.4], [108.8, 22.6, 2.2], [105.9, 21.0, 1.3]],
  han: [[105.9, 21.0, 1.1], [105.7, 19.8, 0.9], [107.0, 17.0, 1.0]],
  south: [[105.9, 21.0, 1.1], [105.7, 19.8, 0.9], [107.0, 17.0, 0.9]],
  annan: [[105.85, 21.0, 0.9]],
  southernhan: [[112.5, 23.2, 2.4], [109.5, 22.6, 1.8]],
  full: [[105.9, 21.0, 1.3], [105.8, 19.5, 1.0], [107.0, 17.2, 0.9]],
  asia_tributaries: [[127.3, 37.0, 2.0], [127.8, 26.4, 1.3], [105.9, 20.5, 2.0]],
  champa_regions: [[108.2, 15.6, 0.8], [108.9, 13.9, 0.8], [109.0, 12.3, 0.7], [108.8, 11.6, 0.7]],
  ming_1407: [[105.9, 21.0, 1.2], [105.7, 19.9, 0.9], [105.6, 18.6, 0.8]],
  divided_1770: [[105.9, 20.6, 1.5], [107.6, 16.4, 1.2], [108.8, 13.6, 1.1]],
  tayson_1771: [[108.85, 13.95, 0.6]],
};

// Dashed frontier lines (e.g. the Trịnh–Nguyễn line at the Gianh River) and fort markers (small squares).
const LINES: Record<string, [number, number][][]> = {
  divided_1770: [[[105.3, 18.05], [105.9, 17.85], [106.47, 17.7]]],
};
const FORTS: Record<string, [number, number][]> = {
  dongda_1789: [[105.875, 20.87], [105.84, 20.925], [105.82, 21.01]],
};

export const RedRiverMap: React.FC<{state: string; frames: number; cinzel: string; body: string}> = ({state, frames, cinzel, body}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, frames], [0, 1], {extrapolateRight: 'clamp'});
  const ease = Easing.inOut(Easing.sin)(p);
  const [c0, c1] = CAMS[state] ?? CAMS.full;
  const cam = {lon: c0.lon + (c1.lon - c0.lon) * ease, lat: c0.lat + (c1.lat - c0.lat) * ease, w: c0.w + (c1.w - c0.w) * ease};
  const [cx, cy] = P(cam.lon, cam.lat);
  const h = (cam.w * 9) / 16;
  const k = cam.w / 1920; // world units per screen px → keep strokes/labels constant on screen
  const reveal = (at = 0) => interpolate(p, [at, at + 0.12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const riverDraw = state === 'draw' ? interpolate(p, [0.05, 0.55], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
  const pulse = 0.5 + 0.5 * Math.sin(f / 6);
  return (
    <svg width={1920} height={1080} viewBox={`${cx - cam.w / 2} ${cy - h / 2} ${cam.w} ${h}`} style={{position: 'absolute'}}>
      <defs>
        <filter id="rough"><feTurbulence baseFrequency="0.04" numOctaves={2} seed={3} /><feDisplacementMap in="SourceGraphic" scale={6 * k} /></filter>
        <pattern id="hatch" width={14 * k} height={14 * k} patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1={0} y1={0} x2={0} y2={14 * k} stroke="#7a6040" strokeWidth={1.2 * k} strokeOpacity={0.55} />
        </pattern>
        <radialGradient id="zone"><stop offset="0%" stopColor={BRAND.vermilion} stopOpacity={0.42} /><stop offset="100%" stopColor={BRAND.vermilion} stopOpacity={0} /></radialGradient>
      </defs>
      {/* sea hatching */}
      <rect x={-1500} y={-1500} width={6000} height={6000} fill="#c9b98f" />
      <rect x={-1500} y={-1500} width={6000} height={6000} fill="url(#hatch)" />
      {WIDE[state] && <rect x={-1500} y={-2600} width={5200} height={5200} fill="#c9b98f" />}
      {WIDE[state] && <rect x={-1500} y={-2600} width={5200} height={5200} fill="url(#hatch)" />}
      <path d={LAND} fill="#f0e2c0" stroke={BRAND.ink} strokeWidth={3 * k} filter="url(#rough)" />
      <path d={WEST_FILL} fill="#f0e2c0" filter="url(#rough)" />
      <path d={path(WEST_COAST)} fill="none" stroke={BRAND.ink} strokeWidth={3 * k} filter="url(#rough)" />
      <path d={SUMATRA} fill="#f0e2c0" stroke={BRAND.ink} strokeWidth={3 * k} filter="url(#rough)" />
      <path d={BORNEO} fill="#f0e2c0" stroke={BRAND.ink} strokeWidth={3 * k} filter="url(#rough)" />
      <path d={HAINAN} fill="#f0e2c0" stroke={BRAND.ink} strokeWidth={3 * k} filter="url(#rough)" />
      {WIDE[state] && (
        <g>
          <path d={NORTH_FILL} fill="#f0e2c0" />
          <path d={N_COAST_D} fill="none" stroke={BRAND.ink} strokeWidth={3 * k} filter="url(#rough)" />
          <path d={TAIWAN} fill="#f0e2c0" stroke={BRAND.ink} strokeWidth={3 * k} filter="url(#rough)" />
          <path d={JAPAN} fill="#f0e2c0" stroke={BRAND.ink} strokeWidth={3 * k} filter="url(#rough)" opacity={0.85} />
          {RYUKYU.map(([lo, la], i) => <circle key={i} cx={P(lo, la)[0]} cy={P(lo, la)[1]} r={14 * k} fill="#f0e2c0" stroke={BRAND.ink} strokeWidth={2 * k} />)}
        </g>
      )}
      {ROUTES[state] && (
        <path d={smooth(ROUTES[state])} fill="none" stroke={BRAND.vermilion} strokeWidth={6 * k} strokeLinecap="round" strokeDasharray={`${4 * k} ${14 * k}`}
          opacity={interpolate(p, [0.05, 0.15], [0, 0.9], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
          mask={`url(#routemask-${state})`} />
      )}
      {ROUTES[state] && (
        <defs>
          <mask id={`routemask-${state}`} maskUnits="userSpaceOnUse" x={-2000} y={-3000} width={6000} height={6000}>
            <path d={smooth(ROUTES[state])} fill="none" stroke="#fff" strokeWidth={30 * k} pathLength={1} strokeDasharray={1}
              strokeDashoffset={1 - interpolate(p, [0.1, 0.8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
          </mask>
        </defs>
      )}
      {/* mountains (decorative ^ marks in the north-west) */}
      {Array.from({length: 22}, (_, i) => {
        const [x, y] = P(100.6 + (i % 6) * 0.75 + (i % 2) * 0.3, 25.6 - Math.floor(i / 6) * 0.8 - (i % 3) * 0.15);
        const s = 22 * k;
        return <path key={i} d={`M${x - s},${y + s * 0.6} L${x},${y - s * 0.6} L${x + s},${y + s * 0.6}`} fill="none" stroke="#6b5233" strokeWidth={1.8 * k} opacity={0.6} />;
      })}
      {(ZONES[state] ?? []).map(([lo, la, r], i) => {
        const [x, y] = P(lo, la);
        return <circle key={i} cx={x} cy={y} r={r * 100 * interpolate(p, [0.05 + i * 0.12, 0.35 + i * 0.12], [0.2, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} fill="url(#zone)" />;
      })}
      <path d={smooth(RED_RIVER)} fill="none" stroke="#3f6f86" strokeWidth={5 * k} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - riverDraw} />
      {state === 'bachdang' && <path d={smooth(BACH_DANG)} fill="none" stroke="#3f6f86" strokeWidth={6 * k} strokeLinecap="round" />}
      {state === 'bachdang' &&
        Array.from({length: 9}, (_, i) => {
          const [x, y] = P(106.62 + i * 0.022, 20.97 - i * 0.012);
          return <line key={i} x1={x} y1={y - 8 * k} x2={x} y2={y + 8 * k} stroke={BRAND.ink} strokeWidth={2.5 * k} opacity={reveal(0.55)} />;
        })}
      {(RINGS[state] ?? []).map(([lo, la, r], i) => {
        const [x, y] = P(lo, la);
        return <circle key={i} cx={x} cy={y} r={r * 100 * (1 + 0.06 * pulse)} fill="none" stroke={BRAND.vermilion} strokeWidth={5 * k} strokeDasharray={`${18 * k} ${12 * k}`} opacity={reveal(0.3)} />;
      })}
      {(LINES[state] ?? []).map((l, i) => (
        <path key={`l${i}`} d={path(l)} fill="none" stroke={BRAND.vermilion} strokeWidth={6 * k} strokeDasharray={`${18 * k} ${12 * k}`} opacity={reveal(0.45)} />
      ))}
      {(FORTS[state] ?? []).map(([lo, la], i) => {
        const [x, y] = P(lo, la);
        const s = 22 * k;
        return <rect key={`f${i}`} x={x - s / 2} y={y - s / 2} width={s} height={s} fill="none" stroke={BRAND.ink} strokeWidth={4 * k} opacity={reveal(0.1 + i * 0.2)} />;
      })}
      {(ARROWS[state] ?? []).map((a, i) => {
        const d = interpolate(p, [0.2, 0.7], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const end = P(...(a[a.length - 1] as [number, number]));
        return (
          <g key={i}>
            <path d={smooth(a)} fill="none" stroke={BRAND.vermilion} strokeWidth={7 * k} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} opacity={0.85} />
            <circle cx={end[0]} cy={end[1]} r={9 * k} fill={BRAND.vermilion} opacity={d > 0.95 ? 1 : 0} />
          </g>
        );
      })}
      {(SEA_ROUTES[state] ?? []).map((a, i) => {
        const d = interpolate(p, [0.08, 0.85], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return (
          <g key={`r${i}`}>
            <mask id={`rm${i}`}><path d={smooth(a)} fill="none" stroke="#fff" strokeWidth={14 * k} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} /></mask>
            <path d={smooth(a)} fill="none" stroke={BRAND.vermilion} strokeWidth={5 * k} strokeLinecap="round" strokeDasharray={`${14 * k} ${12 * k}`} mask={`url(#rm${i})`} />
          </g>
        );
      })}
      {(FRONTS[state] ?? []).map(([lo, la, l, at], i) => {
        const [x, y] = P(lo, la);
        const o = reveal(at);
        return (
          <g key={`f${i}`} opacity={o}>
            <line x1={x - 140 * o} y1={y} x2={x + 25} y2={y} stroke={BRAND.vermilion} strokeWidth={4 * k} strokeDasharray={`${10 * k} ${6 * k}`} />
            <text x={x + 34 * k} y={y + 10 * k} fontFamily={body} fontWeight={700} fontSize={30 * k} fill={BRAND.vermilion} stroke="#efe0bc" strokeWidth={6 * k} paintOrder="stroke">{l}</text>
          </g>
        );
      })}
      {(LABELS[state] ?? []).map((l, i) => {
        const [x, y] = P(l.lon, l.lat);
        const o = reveal(l.at);
        const fs = (l.big ? 40 : 32) * k;
        return (
          <g key={i} opacity={o}>
            <circle cx={x} cy={y} r={(state === 'annan' ? 9 + pulse * 6 : 7) * k} fill={l.color ?? BRAND.ink} />
            <text x={l.lon > 111 ? x - 16 * k : x + 16 * k} y={y - 14 * k} textAnchor={l.lon > 111 ? 'end' : 'start'} fontFamily={l.big && !/[\u1E00-\u1EFF]/.test(l.t) ? cinzel : body} fontWeight={700} fontSize={fs} fill={l.color ?? BRAND.ink} stroke="#efe0bc" strokeWidth={6 * k} paintOrder="stroke">
              {l.t}
            </text>
          </g>
        );
      })}
      {/* compass rose */}
      <g transform={`translate(${cx + cam.w / 2 - 130 * k},${cy - h / 2 + 140 * k}) scale(${k})`} opacity={0.75}>
        <circle r={70} fill="none" stroke={BRAND.ink} strokeWidth={2} />
        <polygon points="0,-90 12,0 0,90 -12,0" fill={BRAND.ink} />
        <polygon points="-90,0 0,12 90,0 0,-12" fill="#8a6a3f" />
        <text y={-100} textAnchor="middle" fontFamily={cinzel} fontSize={30} fill={BRAND.ink}>N</text>
      </g>
    </svg>
  );
};
