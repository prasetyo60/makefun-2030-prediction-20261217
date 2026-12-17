// The Funniest 2030 Prediction in One Line — make.fun entry.
// Deterministic, no network: writes one wholesome, headline-like
// prediction about ordinary life in 2030 to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Three beats: two competent machines, then the unchanged human.
// "Self-driving" pins it to 2030; contractions keep it read-aloud tight.
const prediction: string =
  "In 2030, your fridge will order the milk, your self-driving car " +
  "will apologize for traffic, and you'll still forget why you " +
  "walked into the kitchen.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", prediction, "utf8");
