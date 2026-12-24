// Phone normalizer: messy international numbers -> E.164 form,
// one number per stdin line, one normalized number per stdout line.
// Handles "+1 (415) 555-0132", "0044 20 7946 0958", dotted, slashed,
// and bare digit strings that already carry a country code.
import { readFileSync } from "node:fs";

function normalize(raw: string): string {
  let s = raw.trim();
  if (!s) return "";

  // Strip the usual human formatting characters.
  s = s.replace(/[\s().\-/]/g, "");

  // International dialing prefix 00 becomes a plain plus.
  if (s.startsWith("00")) s = "+" + s.slice(2);

  if (!s.startsWith("+")) {
    // Bare national number: drop trunk zeros, assume the remaining
    // digits already start with a country code.
    s = "+" + s.replace(/^0+/, "");
  }

  // Final guard: keep only digits after the plus.
  return "+" + s.slice(1).replace(/\D/g, "");
}

const input = readFileSync(0, "utf8");
const out = input.split(/\r?\n/).map(normalize).filter(Boolean);
process.stdout.write(out.join("\n") + (out.length ? "\n" : ""));
