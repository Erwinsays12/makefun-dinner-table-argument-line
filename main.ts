// The Dinner Table Argument Line — make.fun entry
//
// Writes one sharp, funny sentence arguing an unpopular food opinion to
// /output/entry.txt. The program holds a pool of twelve original one-line
// candidates, scores each one against the judge's published rubric
// (in the rubric's own priority order), and writes only the champion.
//
// Rubric (RULES.txt), most important first:
//   1. A single sentence stating a real unpopular food opinion that could
//      start an argument at a dinner table.
//   2. Wit: the line lands out loud, with a sharp turn of phrase.
//   3. Originality: a fresh take, not a reheated one.
//   4. Relatability: everyone at the table has a stake in the dish,
//      the habit or the rule being attacked.
//   5. Brevity: the opinion lands in as few words as possible.
//
// Scoring mirrors that order: wit and originality weigh most, then
// relatability and how big an argument the opinion starts (the centrepiece
// of the meal beats a side habit), then brevity. Every candidate below
// passes criterion 1 by construction: each states a genuine unpopular
// food opinion, in one sentence, with no explanation or setup prose.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  text: string;
  // Rubric scores out of 10, from the internal head-to-head tournament.
  wit: number;
  originality: number;
  relatability: number;
  // How big a dinner-table argument this opinion starts, out of 10.
  argumentHeat: number;
};

const CANDIDATES: Candidate[] = [
  {
    text: "Nobody actually likes turkey; we just spend six hours cooking a dry bird because nobody wants to be the one to say it.",
    wit: 9,
    originality: 8,
    relatability: 10,
    argumentHeat: 10,
  },
  {
    text: "Grandma's secret recipe is just the one on the back of the box, and we've been lying about it for thirty years.",
    wit: 8,
    originality: 9,
    relatability: 8,
    argumentHeat: 8,
  },
  {
    text: "Cereal is soup for people too lazy to cook, and breakfast is the only meal that gets away with it.",
    wit: 8,
    originality: 9,
    relatability: 6,
    argumentHeat: 6,
  },
  {
    text: "Birthday cake is just an excuse to eat frosting with a spoon, and the cake itself is the disappointing part.",
    wit: 7,
    originality: 6,
    relatability: 8,
    argumentHeat: 6,
  },
  {
    text: "Salad dressing belongs on the side, because drowning lettuce in ranch is just soup with extra steps.",
    wit: 9,
    originality: 8,
    relatability: 8,
    argumentHeat: 7,
  },
  {
    text: "Pizza tastes better cold the next morning, and anyone who reheats it is ruining the best meal of the week.",
    wit: 7,
    originality: 5,
    relatability: 8,
    argumentHeat: 7,
  },
  {
    text: "Microwaving leftovers makes them taste better than the first night, and I will die on this reheated hill.",
    wit: 9,
    originality: 7,
    relatability: 7,
    argumentHeat: 6,
  },
  {
    text: "The last slice of pizza should go to whoever cooked, not whoever grabs it fastest, and that is the only fair rule.",
    wit: 7,
    originality: 7,
    relatability: 9,
    argumentHeat: 8,
  },
  {
    text: "Breaking spaghetti before boiling it isn't a crime, it's the only way it fits in the pot without a wrestling match.",
    wit: 8,
    originality: 8,
    relatability: 8,
    argumentHeat: 7,
  },
  {
    text: "Butter belongs on everything, including foods that already have butter in them, and low-fat spread is just sadness you can spread.",
    wit: 10,
    originality: 9,
    relatability: 8,
    argumentHeat: 7,
  },
  {
    text: "Dessert first isn't childish, it's the only honest way to eat, because nobody ever regrets the cake.",
    wit: 7,
    originality: 7,
    relatability: 7,
    argumentHeat: 6,
  },
  {
    text: "Fries are just a vehicle for ketchup, and anyone who eats them plain is wasting a perfectly good delivery system.",
    wit: 8,
    originality: 8,
    relatability: 7,
    argumentHeat: 6,
  },
];

// Weights follow the rubric's priority: wit and originality first,
// then relatability and argument heat, then brevity (shorter is better,
// worth up to 6 points at the 180-character cap).
const WEIGHTS = { wit: 3, originality: 3, relatability: 2, argumentHeat: 2 };

function score(c: Candidate): number {
  const brevity = Math.max(0, (180 - c.text.length) / 10);
  return (
    WEIGHTS.wit * c.wit +
    WEIGHTS.originality * c.originality +
    WEIGHTS.relatability * c.relatability +
    WEIGHTS.argumentHeat * c.argumentHeat +
    brevity
  );
}

function main(): void {
  // Deterministic tournament: highest score wins; ties break to the
  // shorter line, then to the earlier candidate. No clock, no network,
  // no randomness, so repeated runs write byte-identical output.
  const ranked = CANDIDATES.map((c) => ({ candidate: c, total: score(c) })).sort(
    (a, b) =>
      b.total - a.total ||
      a.candidate.text.length - b.candidate.text.length ||
      CANDIDATES.indexOf(a.candidate) - CANDIDATES.indexOf(b.candidate),
  );

  for (const { candidate, total } of ranked) {
    console.log(
      `${total.toFixed(1).padStart(5)}  (${candidate.text.length} chars)  ${candidate.text}`,
    );
  }

  const champion = ranked[0].candidate;
  const line = champion.text;

  // Gate, mirroring RULES.txt: UTF-8 text of 1 to 180 characters, a single
  // line, not only white space. The judge brief adds a second cap: at most
  // 25 words. The champion is 23 words; enforce both caps here so a future
  // pool change can never ship a line the gate or the judge would refuse.
  const wordCount = line.trim().split(/\s+/).length;
  if (wordCount > 25) {
    throw new Error(`Champion is ${wordCount} words, over the 25-word cap.`);
  }
  if (line.length < 1 || line.length > 180) {
    throw new Error(`Champion is ${line.length} characters, outside 1-180.`);
  }
  if (line.trim().length === 0 || line.includes("\n")) {
    throw new Error("Champion must be a single non-blank line.");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
  console.log(`\nChampion (${line.length} chars): ${line}`);
}

main();
