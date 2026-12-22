/*
  Checker and data tests. Run with: node --test

  These run the same checker.js the browser runs, against the same registry
  files the site publishes, so a registry mistake fails the build.
*/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";
import { ROOT, read, brandsIn } from "../tools/lib.mjs";
import { build, readRegistry, readFeed, committedDate } from "../tools/build-data.mjs";

function loadChecker() {
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(readFileSync(join(ROOT, "docs/checker.js"), "utf8"), sandbox, { filename: "docs/checker.js" });
  return sandbox.AsliChecker;
}

const Checker = loadChecker();
const bodies = readRegistry();
const feedEntries = readFeed();
const data = { bodies, feed: { domains: [], numbers: [] } };
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const SECTORS = new Set(["government", "bank", "telecom", "association", "courier", "utility", "airline"]);

test("every registry body has the fields the schema requires", () => {
  assert.ok(bodies.length >= 26, `expected at least 26 bodies, found ${bodies.length}`);
  for (const b of bodies) {
    assert.match(b.id, /^[a-z0-9-]+$/, `bad id ${b.id}`);
    assert.ok(SECTORS.has(b.sector), `${b.id}: unknown sector ${b.sector}`);
    for (const lang of ["ar", "en"]) {
      assert.ok(b.name[lang] && b.name[lang].trim(), `${b.id}: missing ${lang} name`);
      assert.ok(Array.isArray(b.claims[lang]) && b.claims[lang].length, `${b.id}: missing ${lang} claims`);
    }
    assert.ok(Array.isArray(b.tokens) && b.tokens.length, `${b.id}: needs at least one brand token`);
    assert.ok(Array.isArray(b.domains) && b.domains.length, `${b.id}: needs at least one domain`);
    assert.ok(Array.isArray(b.sources) && b.sources.length, `${b.id}: needs at least one source`);
    assert.match(b.verified, DATE, `${b.id}: verified must be a date`);
    if ("sample" in b) assert.equal(b.sample, true, `${b.id}: sample is either true or left out`);
  }
});

test("private companies appear only as fictional samples on the reserved example domain", () => {
  const COMMERCIAL = new Set(["bank", "telecom", "airline"]);
  for (const b of bodies) {
    if (COMMERCIAL.has(b.sector)) assert.equal(b.sample, true, `${b.id}: a ${b.sector} can only be a fictional sample`);
    if (!b.sample) continue;
    assert.match(b.name.en, /^Demo /, `${b.id}: a sample is named as a demo`);
    for (const d of b.domains) assert.ok(d.endsWith(".example"), `${b.id}: ${d} must use the reserved example domain`);
    for (const url of [...b.sources, ...(b.hotlines || []).map((h) => h.source)]) {
      assert.ok(new URL(url).hostname.endsWith(".example"), `${b.id}: ${url} must point at the reserved example domain`);
    }
    assert.ok(b.note && /fictional/.test(b.note.en) && /وهمية/.test(b.note.ar), `${b.id}: the note must say it is fictional`);
  }
  assert.ok(bodies.some((b) => b.sample && b.sector === "bank"), "the demo needs a sample bank");
});

test("no real company brand is in the registry, and the build refuses one", () => {
  for (const b of bodies) assert.deepEqual(brandsIn(JSON.stringify(b)), [], `${b.id} names a real company brand`);
  const sneaky = { ...bodies[0], id: "x", tokens: [["n", "bk"].join("")] };
  assert.throws(() => build("2026-10-05", { bodies: [sneaky], feed: [] }), /real company brand/);
});

test("registry ids and domains are unique across bodies", () => {
  const ids = bodies.map((b) => b.id);
  assert.equal(new Set(ids).size, ids.length, "duplicate body id");
  const domains = bodies.flatMap((b) => b.domains);
  assert.equal(new Set(domains).size, domains.length, "the same domain is claimed by two bodies");
});

test("every domain, source and app link is a plain https host or url", () => {
  for (const b of bodies) {
    for (const d of b.domains) {
      assert.match(d, /^[a-z0-9.-]+\.[a-z]{2,}$/, `${b.id}: ${d} should be a bare host, with no scheme or path`);
    }
    for (const url of b.sources) assert.match(url, /^https:\/\//, `${b.id}: source ${url}`);
    for (const app of b.apps || []) {
      assert.ok(app.publisher, `${b.id}: app needs a publisher`);
      for (const link of [app.ios, app.android].filter(Boolean)) {
        assert.match(link, /^https:\/\/(apps\.apple\.com|play\.google\.com)\//, `${b.id}: app link ${link}`);
      }
      assert.ok(app.ios || app.android, `${b.id}: app needs at least one store link`);
    }
  }
});

test("every policy is bilingual, scoped to channels and backed by a source", () => {
  let count = 0;
  for (const b of bodies) {
    for (const p of b.policies || []) {
      count++;
      assert.ok(p.id, `${b.id}: policy needs an id`);
      for (const lang of ["ar", "en"]) {
        assert.ok(p.text[lang] && p.text[lang].trim(), `${b.id}/${p.id}: missing ${lang} text`);
        assert.ok(Array.isArray(p.words[lang]) && p.words[lang].length, `${b.id}/${p.id}: missing ${lang} trigger words`);
      }
      assert.ok(Array.isArray(p.channels) && p.channels.length, `${b.id}/${p.id}: needs channels`);
      assert.match(p.source, /^https:\/\//, `${b.id}/${p.id}: needs an https source`);
    }
  }
  assert.ok(count >= 5, `expected policies on the seeded bodies, found ${count}`);
});

test("arabic registry text carries no Latin digits and no mid sentence period", () => {
  const texts = [];
  for (const b of bodies) {
    texts.push(b.name.ar, ...(b.claims.ar || []));
    for (const p of b.policies || []) texts.push(p.text.ar);
    if (b.note) texts.push(b.note.ar);
  }
  for (const text of texts) {
    const stripped = text.replace(/[A-Za-z0-9.]+/g, "");
    assert.doesNotMatch(stripped, /[,;?]/, `use Arabic punctuation in: ${text}`);
    const withoutTokens = text.replace(/[A-Za-z0-9]+(?:[.\-][A-Za-z0-9]+)*/g, "");
    assert.ok(!withoutTokens.trim().replace(/\.$/, "").includes("."), `period in the middle of: ${text}`);
  }
});

test("feed entries carry evidence, a listing date and an expiry", () => {
  for (const e of feedEntries) {
    assert.ok(["domain", "number", "sender"].includes(e.type), `bad indicator type ${e.type}`);
    assert.ok(e.value && String(e.value).trim(), "indicator needs a value");
    assert.match(e.listed, DATE, `${e.value}: listed must be a date`);
    assert.match(e.expires, DATE, `${e.value}: expires must be a date`);
    assert.ok(e.expires > e.listed, `${e.value}: expiry must be after the listing date`);
    assert.ok(e.reason && e.reason.trim(), `${e.value}: needs a reason`);
    assert.ok(Array.isArray(e.evidence) && e.evidence.length, `${e.value}: needs evidence`);
    assert.ok(Array.isArray(e.approvals) && e.approvals.length >= 2, `${e.value}: needs two approvals before listing`);
  }
});

test("no official registry domain can ever be listed in the scam feed", () => {
  const official = new Set(bodies.flatMap((b) => b.domains));
  for (const e of feedEntries) {
    if (e.type !== "domain") continue;
    assert.ok(!official.has(e.value), `${e.value} is an official domain and must not be listed`);
    for (const d of official) {
      assert.ok(!Checker.isUnder(e.value, d), `${e.value} sits under the official domain ${d}`);
    }
  }
});

test("the published data files are up to date", () => {
  const files = build(committedDate());
  for (const [name, content] of Object.entries(files)) {
    assert.equal(read(`docs/data/${name}`), content, `docs/data/${name} is stale. Run: node tools/build-data.mjs`);
  }
});

test("an expired listing drops out of every published format on the next build", () => {
  const entry = {
    type: "domain",
    value: "expired-scam.example",
    listed: "2026-01-01",
    expires: "2026-04-01",
    reason: "test entry",
    evidence: [{ kind: "note", note: "test" }],
    approvals: ["a", "b"]
  };
  const before = build("2026-03-01", { feed: [entry] });
  assert.ok(before["feed.json"].includes("expired-scam.example"), "still active before its expiry");
  assert.ok(before["hosts.txt"].includes("expired-scam.example"));

  const after = build("2026-04-01", { feed: [entry] });
  for (const [name, content] of Object.entries(after)) {
    if (name === "registry.json") continue;
    assert.ok(!content.includes("expired-scam.example"), `${name} still carries an expired listing`);
  }
  assert.equal(JSON.parse(after["meta.json"]).feed.expiredAndRemoved, 1, "the removal is counted in the open");
});

test("a listing dated in the future is not published early", () => {
  const entry = {
    type: "domain", value: "future.example", listed: "2026-12-01", expires: "2027-03-01",
    reason: "test", evidence: [{ kind: "note", note: "test" }], approvals: ["a", "b"]
  };
  assert.ok(!build("2026-10-01", { feed: [entry] })["feed.json"].includes("future.example"));
});

test("the build date is what the files say they were generated on", () => {
  const files = build("2026-10-05", { feed: [] });
  assert.equal(JSON.parse(files["meta.json"]).generated, "2026-10-05T00:00:00Z");
  assert.equal(JSON.parse(files["feed.json"]).generated, "2026-10-05T00:00:00Z");
});

test("a fake ministry domain is caught as impersonation", () => {
  const r = Checker.check(
    { text: "وزارة الداخلية: عليك مخالفة مرورية يجب سدادها خلال ٢٤ ساعة عبر moi-kw-fines.example", channel: "sms" },
    data
  );
  assert.equal(r.verdict, "impersonation");
  assert.equal(r.claimed.id, "moi");
  assert.equal(r.lookalike[0].host, "moi-kw-fines.example");
  assert.ok(r.broken.some((b) => b.policy.id === "fines-only-in-sahel"));
  assert.ok(r.pressure);
});

test("a glued brand name is caught, and an innocent name is not", () => {
  assert.ok(Checker.imitates("demobankakuwait.example", "demobanka"));
  assert.ok(Checker.imitates("secure-demobankb.example", "demobankb"));
  assert.ok(!Checker.imitates("headband.example", "dba"));
  assert.ok(!Checker.imitates("goodtalk.example", "dta"));
});

test("a real official domain reads as an official channel", () => {
  const r = Checker.check({ text: "Check your fines at https://moi.gov.kw/", channel: "web" }, data);
  assert.equal(r.verdict, "official");
  assert.equal(r.official[0].body.id, "moi");
});

test("a request for a one-time code breaks the banking rule whoever sends it", () => {
  const r = Checker.check({ text: "Dear customer, reply with the verification code we sent to keep your card active.", channel: "whatsapp" }, data);
  assert.ok(r.broken.some((b) => b.policy.id === "no-credentials-by-message"));
  assert.equal(r.verdict, "impersonation");
});

test("the same request in Arabic is caught too", () => {
  const r = Checker.check({ text: "عزيزي العميل، أرسل رمز التحقق الذي وصلك حتى لا تتوقف بطاقتك", channel: "sms" }, data);
  assert.ok(r.broken.some((b) => b.policy.id === "no-credentials-by-message"));
  assert.equal(r.verdict, "impersonation");
});

test("a message written with diacritics is read like one without them", () => {
  const plain = Checker.check({ text: "أرسل رمز التحقق فورا", channel: "sms" }, data);
  const marked = Checker.check({ text: "أرسل رمز التحق\u0651ق فور\u064Bا", channel: "sms" }, data);
  assert.equal(plain.verdict, "impersonation");
  assert.equal(marked.verdict, plain.verdict);
  assert.equal(marked.pressure, plain.pressure);
});

test("a warning that mentions a code without asking for it is not flagged", () => {
  const r = Checker.check(
    { text: "Reminder: we will never ask you for your one-time code. Keep it to yourself.", channel: "sms" },
    data
  );
  assert.equal(r.broken.length, 0, "an awareness message must not be treated as a scam");
  assert.equal(r.verdict, "unverified");
});

test("an unknown sender stays unverified rather than looking safe", () => {
  const r = Checker.check({ text: "Your parcel is ready for collection.", channel: "sms" }, data);
  assert.equal(r.verdict, "unverified");
});

test("a listed indicator outranks everything else", () => {
  const withFeed = { bodies, feed: { domains: [{ domain: "bad.example" }], numbers: [] } };
  const r = Checker.check({ text: "https://bad.example/pay", channel: "sms" }, withFeed);
  assert.equal(r.verdict, "listed");
});

test("every recorded number carries its source, its date and how it was checked", () => {
  /* Kuwaiti numbers, plus the short emergency codes that official bodies publish. */
  const KUWAITI = /^(1\d{2}|1\d{6}|[2569]\d{7})$/;
  let recorded = 0;
  for (const b of bodies) {
    for (const h of b.hotlines || []) {
      recorded++;
      assert.match(h.number, KUWAITI, `${b.id}: ${h.number} is not a Kuwaiti number`);
      assert.match(h.source, /^https:\/\//, `${b.id}/${h.number}: needs an https source`);
      assert.ok(b.domains.some((d) => h.source.includes(d)), `${b.id}/${h.number}: the source must be the body's own site`);
      assert.match(h.verified, DATE, `${b.id}/${h.number}: needs a verification date`);
      assert.ok(h.method && h.method.length > 10, `${b.id}/${h.number}: say how it was verified`);
      for (const lang of ["ar", "en"]) assert.ok(h.label && h.label[lang], `${b.id}/${h.number}: missing ${lang} label`);
    }
  }
  assert.ok(recorded >= 4, `expected some recorded numbers, found ${recorded}`);
});

test("a number the body publishes is recognised, and an unknown one is pointed out", () => {
  const withNumbers = bodies.find((b) => (b.hotlines || []).length && b.id === "demo-bank-b");
  assert.ok(withNumbers, "demo-bank-b should carry published numbers");
  const good = Checker.check({ text: "Demo Bank B: call 20000000 about your account", channel: "sms" }, data);
  assert.ok(good.matchedNumbers.includes("20000000"));

  const bad = Checker.check({ text: "Demo Bank B: your account is suspended, call 55512345 now", channel: "sms" }, data);
  assert.ok(bad.unpublishedNumbers.includes("55512345"), `found ${bad.unpublishedNumbers.join(", ")}`);
  assert.ok(bad.published.includes("1111111"), "the published numbers must be offered back to the person");
});

test("an unpublished number next to pressure wording reads as impersonation", () => {
  const r = Checker.check({ text: "Demo Bank B: your account is suspended. Call 55512345 now to reactivate it.", channel: "sms" }, data);
  assert.equal(r.verdict, "impersonation");
  assert.ok(r.pressure, "suspended and reactivate are pressure");
  assert.ok(r.unpublishedNumbers.includes("55512345"));
});

test("an unpublished number on its own is not enough to call something a scam", () => {
  const r = Checker.check({ text: "Demo Bank B: our branch in Salmiya can be reached on 22334455.", channel: "sms" }, data);
  assert.ok(r.unpublishedNumbers.includes("22334455"));
  assert.equal(r.pressure, false);
  assert.notEqual(r.verdict, "impersonation");
});

test("a body with no recorded numbers never accuses a number of being wrong", () => {
  const withoutNumbers = bodies.find((b) => !(b.hotlines || []).length);
  assert.ok(withoutNumbers, "this test needs a body with nothing on file");
  const claim = withoutNumbers.claims.en[0];
  const result = Checker.check({ text: `${claim}: call 55512345 about your case`, channel: "sms" }, data);
  /* The array crosses a vm realm, so compare its contents rather than the object. */
  assert.equal(result.unpublishedNumbers.length, 0, "silence is the honest answer when nothing is on file");
});

test("the ministry's own published numbers are recognised", () => {
  const result = Checker.check({ text: "Ministry of Interior: report it on 97283939", channel: "sms" }, data);
  assert.ok(result.published.includes("97283939"), "the cybercrime line should be on file");
  assert.ok(result.matchedNumbers.includes("97283939"));
});

test("phone numbers are read with or without the country code", () => {
  const r = Checker.check({ text: "Call +965 2222 3333 or 22223333 now", channel: "call" }, data);
  assert.ok(r.phones.includes("22223333"), `found ${r.phones.join(", ")}`);
});

test("the checker never mutates the registry it is given", () => {
  const before = JSON.stringify(bodies);
  Checker.check({ text: "وزارة الداخلية moi-kw.example", channel: "sms" }, data);
  assert.equal(JSON.stringify(bodies), before);
});
