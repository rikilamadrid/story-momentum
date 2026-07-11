import { detectGaps, topGap } from "../src/lib/llm/gapDetection";
import type { StoryBible } from "../src/lib/types";

const cases: { name: string; bible: StoryBible; expectTopGapContains: string }[] = [
  {
    name: "empty story",
    bible: { storyId: "test", premise: "test", characters: [], threads: [] },
    expectTopGapContains: "no characters",
  },
  {
    name: "protagonist only, no antagonist",
    bible: {
      storyId: "test",
      premise: "test",
      characters: [
        {
          name: "Mara",
          role: "protagonist",
          traits: ["stubborn", "loyal"],
          motivations: "wants to find her sister",
          unknownsGaps: [],
        },
      ],
      threads: [{ description: "Mara's sister went missing", status: "open" }],
    },
    expectTopGapContains: "opposing character",
  },
  {
    name: "protagonist with no motivation, has antagonist",
    bible: {
      storyId: "test",
      premise: "test",
      characters: [
        { name: "Mara", role: "protagonist", traits: ["stubborn"], motivations: null, unknownsGaps: [] },
        { name: "Toby", role: "antagonist", traits: ["cold"], motivations: "power", unknownsGaps: [] },
      ],
      threads: [{ description: "Mara vs Toby", status: "open" }],
    },
    expectTopGapContains: "motivation",
  },
];

let failures = 0;
for (const c of cases) {
  const gap = topGap(c.bible);
  const pass = gap.description.toLowerCase().includes(c.expectTopGapContains.toLowerCase());
  console.log(`[${pass ? "PASS" : "FAIL"}] ${c.name}`);
  console.log(`  top gap: ${gap.description}`);
  if (!pass) {
    failures += 1;
    console.log(`  expected to contain: "${c.expectTopGapContains}"`);
  }
  console.log(`  all gaps: ${detectGaps(c.bible).map((g) => g.description).join(" | ")}`);
}

if (failures > 0) {
  console.error(`\n${failures} case(s) failed`);
  process.exit(1);
} else {
  console.log("\nAll gap-detection cases passed");
}
