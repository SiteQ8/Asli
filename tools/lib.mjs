/*
  Loads docs/content.js and docs/engine.js exactly as the browser does, so the
  tests and the text builder check the same code that ships on the page.
*/
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

export function read(rel) {
  return readFileSync(join(ROOT, rel), "utf8");
}

export function loadContent() {
  const sandbox = {};
  vm.createContext(sandbox);
  for (const file of ["docs/content.js", "docs/engine.js"]) {
    vm.runInContext(read(file), sandbox, { filename: file });
  }
  /* A JSON round trip gives plain objects from this realm, which keeps deep equality checks honest. */
  const C = JSON.parse(JSON.stringify(sandbox.ASLI));
  return { C, E: sandbox.AsliEngine };
}

/* The one detection engine, loaded the way the browser loads it. */
export function loadChecker() {
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(read("docs/checker.js"), sandbox, { filename: "docs/checker.js" });
  return sandbox.AsliChecker;
}

/*
  Real Kuwaiti company brands must not come back into this repository. Banks,
  telcos, airlines and other private companies appear only as fictional sample
  bodies marked "sample": true. The words are split so this guard does not
  match itself.
*/
const w = (...parts) => parts.join("");
export const BRAND_GUARD = [
  [w("\\bn", "bk")],
  [w("national bank ", "of kuwait")],
  [w("\\bk", "fh\\b")],
  [w("kuwait fin", "ance house")],
  [w("b[o0]u", "byan")],
  [w("\\bbur", "gan\\b")],
  [w("\\bgulf-?b", "ank\\b")],
  [w("Gulf ", "Bank"), ""],
  [w("\\bwar", "ba\\b(?! island)")],
  [w("\\bk", "ib\\b")],
  [w("kuwait inter", "national bank")],
  [w("\\ba", "bk\\b")],
  [w("ea", "hli")],
  [w("al ?ah", "li bank")],
  [w("ahli ", "united")],
  [w("commercial bank ", "of kuwait")],
  [w("\\bcbk", "\\.com\\b")],
  [w("\\bza", "in\\b")],
  [w("oore", "doo")],
  [w("\\bs", "tc\\b")],
  [w("kuwait ?air", "ways")],
  [w("jazeera ?air", "ways")],
  [w("\\bkn", "et\\b")],
  [w("k-", "net\\b")],
  [w("bour", "sa")],
  [w("tala", "bat")],
  [w("also", "haya")],
  [w("بنك الكويت ", "الوطني")],
  [w("بيت التمويل ", "الكويتي")],
  [w("بوب", "يان")],
  [w("برق", "ان")],
  [w("بنك ", "الخليج")],
  [w("بنك ", "ور", "بة")],
  [w("زين ", "الكويت")],
  [w("[أا]ور", "يدو")],
  [w("الخطوط الجوية ", "الكويتية")],
  [w("كي ", "نت")],
  [w("بورصة ", "الكويت")]
].map(([source, flags = "i"]) => new RegExp(source, flags));

/* Returns the guard patterns a text matches, so a caller can say which brand came back. */
export function brandsIn(text) {
  return BRAND_GUARD.filter((re) => re.test(String(text || ""))).map((re) => re.source);
}
