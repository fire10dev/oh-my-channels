import React from "react";
import { Composition, Series } from "remotion";
import { T } from "./theme";
import {
  BigNumber, BigNumberProps, Quote, QuoteProps, DocCard, DocCardProps, Clipping, ClippingProps,
  BarChart, BarChartProps, Timeline, TimelineProps, Versus, VersusProps, Checklist, ChecklistProps,
  ChapterTitle, ChapterTitleProps,
} from "./templates/Cards";
import { MapScene, MapSceneProps } from "./templates/MapScene";
import { Still, StillProps } from "./templates/Still";
import { Pilot, PilotProps, pilotMetadata, Scene, Thumb } from "./Pilot";
import hz001 from "./data/hz001.json";

const hz001Props: PilotProps = { vid: "hz001", scenes: hz001.scenes as Scene[], timing: [], music: hz001.music, musicVol: 0.08 };

/* Demo props: a "Strait of Hormuz closes" scenario. Figures are demo placeholders — check sources before use. */
const hud = { chapter: "02 · The strait", clock: "T+ 06:00" };

const demo = {
  ChapterTitle: { num: 2, title: "The strait closes", sub: "Hour 0 to hour 24", clock: "T+ 00:00" } as ChapterTitleProps,
  Checklist: { ...hud, title: "What happens, step by step", items: ["The strait", "The tankers", "The price", "The shelves", "The bill"], active: 1 } as ChecklistProps,
  MapScene: {
    ...hud,
    title: "21 miles wide",
    sub: "and a fifth of the world's oil",
    focus: ["Iran"],
    frameOn: ["Iran", "Oman", "United Arab Emirates", "Qatar"],
    startOn: ["Iran", "Saudi Arabia", "Egypt", "India"],
    markers: [{ at: [56.4, 26.6], label: "Strait of Hormuz" }],
    rings: [{ at: [56.4, 26.6], km: 300, label: "300 km missile range" }],
    arcs: [{ from: [51.4, 35.7], to: [56.4, 26.6] }],
    source: "EIA, World Oil Transit Chokepoints",
  } as MapSceneProps,
  BigNumber: { ...hud, label: "Oil through Hormuz, per day", value: 20, suffix: " M bbl", caption: "About 1 in 5 barrels on Earth", source: "EIA" } as BigNumberProps,
  Quote: { ...hud, text: "Closing the strait would be the single largest supply shock in history.", who: "Energy analyst, illustrative" } as QuoteProps,
  DocCard: {
    ...hud, heading: "Who can bypass it?", sub: "Pipelines, on paper", docTitle: "Bypass capacity",
    rows: [["Saudi East-West line", "~5 M b/d"], ["UAE Habshan–Fujairah", "~1.5 M b/d"], ["Iraq, Kuwait, Qatar", "none"], ["Gap left", "~13 M b/d"]],
    highlight: 3, source: "EIA",
  } as DocCardProps,
  Clipping: {
    ...hud,
    clips: [
      { outlet: "Wire · 2019", headline: "Tankers attacked near the Gulf of Oman" },
      { outlet: "Daily · 2024", headline: "Shipping insurers raise Gulf war-risk premiums" },
      { outlet: "Wire · 2026", headline: "Navies warn the strait could be mined within hours", mark: "mined within hours" },
    ],
  } as ClippingProps,
  BarChart: {
    ...hud, clock: "T+ 7 DAYS", title: "Brent crude", unit: "$ per barrel",
    bars: [{ label: "DAY 0", value: 78 }, { label: "DAY 1", value: 104 }, { label: "DAY 3", value: 121 }, { label: "DAY 7", value: 138 }],
    source: "Scenario estimate",
  } as BarChartProps,
  Timeline: {
    ...hud, title: "Every time it came close",
    points: [{ date: "1988", label: "Tanker War" }, { date: "2012", label: "Closure threat" }, { date: "2019", label: "Tanker seizures" }, { date: "2026", label: "This scenario" }],
  } as TimelineProps,
  Versus: {
    ...hud, clock: "T+ 30 DAYS", kicker: "Central banks can't do both",
    left: { title: "Fight inflation", note: "Raise rates" }, right: { title: "Save growth", note: "Cut rates" },
  } as VersusProps,
};

const D = 150; // 5 s per template
const all: [string, React.FC<any>, object][] = [
  ["ChapterTitle", ChapterTitle, demo.ChapterTitle],
  ["Checklist", Checklist, demo.Checklist],
  ["MapScene", MapScene, demo.MapScene],
  ["BigNumber", BigNumber, demo.BigNumber],
  ["Quote", Quote, demo.Quote],
  ["DocCard", DocCard, demo.DocCard],
  ["Clipping", Clipping, demo.Clipping],
  ["BarChart", BarChart, demo.BarChart],
  ["Timeline", Timeline, demo.Timeline],
  ["Versus", Versus, demo.Versus],
];

const Demo: React.FC = () => (
  <Series>
    {all.map(([id, C, props]) => (
      <Series.Sequence key={id} durationInFrames={D}>
        <C {...props} />
      </Series.Sequence>
    ))}
  </Series>
);

/* Style comparison: same scene, 3 treatments */
const cmp = { ...hud, clock: "T+ 02:00", caption: "Hour 2: the first tanker turns back", source: "Scenario" };
const compare: [string, StillProps][] = [
  ["CmpA-Photo", { ...cmp, src: "test/photo.jpg", mode: "photo" }],
  ["CmpB-Duotone", { ...cmp, src: "test/lineart.png", mode: "duotone" }],
  ["CmpC-Operator", { ...cmp, src: "test/lineart.png", mode: "duotone", operator: { pose: "point", x: 1500, y: 860, scale: 1.0 } }],
  ["CmpD-InImage", { ...cmp, src: "test/lineart-char.png", mode: "duotone" }],
  ["CmpF-Cast", { ...cmp, caption: "Hour 2: four specialists, one strait", src: "test/lineart.png", mode: "paper", chars: [
    { src: "chars/cut/04-hard-hat.png", x: 960, h: 470 },
    { src: "chars/cut/03-red-glasses.png", x: 1180, h: 450 },
    { src: "chars/cut/09-headphones.png", x: 1420, h: 460, flip: true },
    { src: "chars/cut/05-go-bag.png", x: 1640, h: 450, flip: true },
  ] }],
  ["CmpE-Paper", { ...cmp, src: "test/lineart.png", mode: "paper", char: { src: "test/char-point-cut.png", x: 1420, h: 600, flip: true } }],
];

export const Root: React.FC = () => (
  <>
    <Composition id="Pilot-HZ001" component={Pilot} defaultProps={hz001Props} calculateMetadata={pilotMetadata} durationInFrames={300} fps={T.fps} width={T.W} height={T.H} />
    <Composition id="Thumb-HZ001" component={Thumb} defaultProps={{ text: "NEVER|REOPENS?" }} durationInFrames={120} fps={T.fps} width={T.W} height={T.H} />
    {compare.map(([id, props]) => (
      <Composition key={id} id={id} component={Still} defaultProps={props} durationInFrames={D} fps={T.fps} width={T.W} height={T.H} />
    ))}
    <Composition id="Demo" component={Demo} durationInFrames={D * all.length} fps={T.fps} width={T.W} height={T.H} />
    {all.map(([id, C, props]) => (
      <Composition key={id} id={id} component={C} defaultProps={props} durationInFrames={D} fps={T.fps} width={T.W} height={T.H} />
    ))}
  </>
);
