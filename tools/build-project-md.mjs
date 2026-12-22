#!/usr/bin/env node
/*
  Builds PROJECT.md (English) and PROJECT.ar.md (Arabic) from docs/content.js.
  node tools/build-project-md.mjs          writes both files
  node tools/build-project-md.mjs --check  fails if either file is out of date
*/
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { ROOT, loadContent, loadChecker } from "./lib.mjs";
import { readRegistry } from "./build-data.mjs";

export const FILES = { en: "PROJECT.md", ar: "PROJECT.ar.md" };

export function buildText(lang) {
  const { C } = loadContent();
  const T = (key) => {
    const pair = C.t[key];
    if (!pair) throw new Error("Missing text key: " + key);
    return pair[lang];
  };
  const P = (pair) => pair[lang];
  const other = lang === "ar" ? "en" : "ar";
  const out = [];
  const line = (s = "") => out.push(s);
  const heading = (level, text) => { line(`${"#".repeat(level)} ${text}`); line(); };
  const paragraph = (text) => { line(text); line(); };
  const rows = (list) => {
    for (const item of list) {
      line(`- **${P(item.title)}**: ${P(item.body)}`);
      if (item.url) {
        line();
        line(`  [${T("common.source")}](${item.url})`);
        line();
      }
    }
    line();
  };

  heading(1, T("meta.title"));
  paragraph(T("meta.description"));
  paragraph(`> ${T("md.built")}`);
  paragraph(`${T("md.live")}: ${C.site}?lang=${lang}`);
  paragraph(`${T("md.otherLang")}: [${FILES[other]}](${FILES[other]})`);

  heading(2, T("hero.title"));
  paragraph(T("hero.lead"));
  paragraph(T("hero.status"));
  paragraph(T("hero.name"));

  heading(2, T("problem.title"));
  paragraph(T("problem.lead"));
  for (const e of C.evidence) {
    line(`- ${P(e.fact)}`);
    line();
    line(`  [${P(e.source)}](${e.url})`);
    line();
  }
  heading(3, T("problem.analysisLabel"));
  paragraph(T("problem.analysis"));

  heading(2, T("idea.title"));
  paragraph(T("idea.lead"));
  heading(3, T("idea.blockTitle"));
  for (const item of C.idea.block) line(`- ${P(item)}`);
  line();
  heading(3, T("idea.regTitle"));
  for (const item of C.idea.registry) line(`- ${P(item)}`);
  line();
  heading(3, T("idea.localTitle"));
  paragraph(T("idea.local"));
  heading(3, T("idea.openTitle"));
  rows(C.idea.open);

  heading(2, T("demo.title"));
  paragraph(T("demo.lead"));
  paragraph(`> ${T("demo.notice")}`);
  const verdicts = {
    impersonation: [T("v.impersonation"), T("v.impersonationWhy")],
    official: [T("v.official"), T("v.officialWhy")],
    unverified: [T("v.unverified"), T("v.unverifiedWhy")]
  };
  const Checker = loadChecker();
  const bodies = readRegistry();
  for (const s of C.demo.samples) {
    const r = Checker.check({ text: s.text, channel: s.channel }, { bodies, feed: { domains: [], numbers: [] } });
    const [label, why] = verdicts[r.verdict === "listed" ? "impersonation" : r.verdict];
    const name = typeof s.from === "string" ? s.from : P(s.from);
    // a phone number keeps its order inside an Arabic line
    const sender = lang === "ar" && /^\+?[\d ]+$/.test(name) ? `<span dir="ltr">${name}</span>` : name;
    heading(3, P(s.label));
    line(`- **${T("demo.from")}**: ${sender}`);
    line(`- **${T("demo.channel")}**: ${P(s.channelName)}`);
    line(`- **${T("md.message")}**:`);
    line();
    line(`  > ${s.text}`);
    line();
    line(`- **${T("demo.verdict")}**: ${label}`);
    line();
    line(`  ${why}`);
    line();
    line(`- **${T("demo.todo")}**: ${P(s.advice)}`);
    line();
  }

  heading(2, T("how.title"));
  paragraph(T("how.lead"));
  for (const stage of C.stages) {
    heading(3, P(stage.title));
    rows(stage.parts);
  }

  heading(2, T("trust.title"));
  paragraph(T("trust.lead"));
  rows(C.trust);

  heading(2, T("data.title"));
  paragraph(T("data.lead"));
  line(`| ${T("data.file")} | ${T("data.use")} |`);
  line("| --- | --- |");
  for (const f of C.files) line(`| ${f.names.map((n) => `[${n}](${C.site}data/${n})`).join(" ")} | ${P(f.use)} |`);
  line();
  paragraph(`[${T("data.mcp")}](mcp/README.md)`);

  heading(2, T("related.title"));
  paragraph(T("related.lead"));
  for (const r of C.related) line(`- [${P(r.name)}](https://github.com/SiteQ8/${r.repo}): ${P(r.role)}`);
  line();
  line("---");
  line();
  paragraph(T("footer.by"));
  line(`[${T("footer.source")}](${C.repo})`);

  let body = out.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
  if (lang === "ar") body = `<div dir="rtl" lang="ar">\n\n${body}\n</div>\n`;
  return body;
}

function main() {
  const check = process.argv.includes("--check");
  let stale = 0;
  for (const [lang, file] of Object.entries(FILES)) {
    const path = join(ROOT, file);
    const next = buildText(lang);
    const current = existsSync(path) ? readFileSync(path, "utf8") : null;
    if (check) {
      if (current !== next) {
        console.error(`${file} is out of date. Run: node tools/build-project-md.mjs`);
        stale++;
      }
    } else if (current !== next) {
      writeFileSync(path, next);
      console.log(`wrote ${file}`);
    } else {
      console.log(`${file} is up to date`);
    }
  }
  if (stale) process.exit(1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
