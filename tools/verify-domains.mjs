#!/usr/bin/env node
/*
  Checks that every domain in the registry still resolves and answers over HTTPS.

  node tools/verify-domains.mjs
  node tools/verify-domains.mjs --report report.md

  A domain that stops answering is not deleted. It is reported, because a
  disappearing official domain is itself worth knowing about: it can be a
  migration, an outage, or a name about to be picked up by somebody else.
*/
import { writeFileSync } from "node:fs";
import { lookup } from "node:dns/promises";
import { readRegistry } from "./build-data.mjs";

const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

async function reach(host) {
  try {
    await lookup(host);
  } catch {
    return { host, ok: false, how: "does not resolve" };
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  try {
    const res = await fetch("https://" + host + "/", {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: { "user-agent": UA }
    });
    /* Bot protection answers 403 or 503. The host is alive, which is the point. */
    return { host, ok: true, how: "answers over https with " + res.status };
  } catch (error) {
    return { host, ok: false, how: "resolves but the request failed: " + String(error.message || error).slice(0, 60) };
  } finally {
    clearTimeout(timer);
  }
}

/* Sample bodies are fictional and their .example domains never resolve, so they are skipped. */
const bodies = readRegistry().filter((b) => !b.sample);
const jobs = bodies.flatMap((b) => b.domains.map((d) => ({ body: b, domain: d })));
const results = [];

for (const job of jobs) {
  const r = await reach(job.domain);
  results.push({ ...r, body: job.body.id });
  console.log(`${r.ok ? "ok  " : "FAIL"} ${job.body.id.padEnd(18)} ${r.host.padEnd(22)} ${r.how}`);
}

const bad = results.filter((r) => !r.ok);
console.log(`\n${results.length - bad.length} of ${results.length} listed domains answered`);

/*
  The registry promises re-verification every 90 days. An entry past that date
  is not wrong, but it is no longer vouched for, and the report says so.
*/
const STALE_DAYS = 90;
const now = Date.now();
const stale = bodies.filter((b) => (now - Date.parse(b.verified + "T00:00:00Z")) / 86400000 > STALE_DAYS);
if (stale.length) {
  console.log(`${stale.length} entries were last verified more than ${STALE_DAYS} days ago: ${stale.map((b) => b.id).join(", ")}`);
}

const reportFlag = process.argv.indexOf("--report");
if (reportFlag > -1 && process.argv[reportFlag + 1]) {
  const lines = [];
  if (bad.length) {
    lines.push(
      "These domains are listed in the registry as genuine official channels, and they stopped answering:",
      "",
      ...bad.map((r) => `- \`${r.host}\` (${r.body}): ${r.how}`),
      "",
      "A domain that stops answering is reviewed, not deleted. Check whether the body moved, whether it is an outage, and whether the name is at risk of being taken over.",
      ""
    );
  }
  if (stale.length) {
    lines.push(
      `These entries are past the ${STALE_DAYS} day re-verification the registry promises:`,
      "",
      ...stale.map((b) => `- \`${b.id}\`, last verified ${b.verified}`),
      "",
      "Open each body's own site, confirm the domains, apps and numbers are still theirs, and update the verified date."
    );
  }
  writeFileSync(process.argv[reportFlag + 1], lines.join("\n") + "\n");
}

if (bad.length || stale.length) process.exit(1);
