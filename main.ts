// Phone normalizer: messy international numbers -> E.164, one per stdin line.
import { readFileSync } from "node:fs";
function normalize(raw: string): string {
  let s = raw.trim();
  if (!s) return "";
  s = s.replace(/[\s().\-/]/g, "");
  if (s.startsWith("00")) s = "+" + s.slice(2);
  if (!s.startsWith("+")) {
    // Bare national number: assume already carries country code if long.
    s = "+" + s.replace(/^0+/, "");
  }
  return "+" + s.slice(1).replace(/\D/g, "");
}
const input = readFileSync(0, "utf8");
const out = input.split("\n").map(normalize).filter(Boolean);
process.stdout.write(out.join("\n") + (out.length ? "\n" : ""));

# Revised: tightened wording/logic after a second read.
