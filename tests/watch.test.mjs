/*
  Watch tests. Run with: node --test

  Two things matter here. The scoring must catch real squats without flagging
  innocent names, and nothing the watcher writes into this repository may reveal
  a name before it has been reviewed.
*/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT } from "../tools/lib.mjs";
import { readRegistry } from "../tools/build-data.mjs";
import { score, rank, deleet, tokenHit, isUnder } from "../tools/lookalike.mjs";
import { evaluate, hashName, queriesFor, loadSeen, markDelivered, rotate, realBodies } from "../tools/ct-watch.mjs";

const bodies = readRegistry();
const scoreOf = (name) => score(name, bodies);

test("an official domain never becomes a candidate", () => {
  for (const body of bodies) {
    for (const domain of body.domains) {
      for (const name of [domain, "www." + domain, "login." + domain]) {
        const r = scoreOf(name);
        assert.equal(r.candidate, false, `${name} must never be a candidate`);
        assert.equal(r.score, 0, `${name} scored ${r.score}`);
      }
    }
  }
});

test("names that borrow a brand are caught, with the right body", () => {
  const cases = [
    ["moi-kw-fines.example", "moi"],
    ["moi.gov.kw.pay.example", "moi"],
    ["secure-demobankb-login.top", "demo-bank-b"],
    ["demobankakuwait.example", "demo-bank-a"],
    ["dba0nline.example", "demo-bank-a"],
    ["my-dbb-account.example", "demo-bank-b"],
    ["demobankb-verify.xyz", "demo-bank-b"],
    ["sahel-gov-kw.xyz", "paci"],
    ["demotela-recharge-kw.top", "demo-telecom-a"],
    ["kuwaitpost-fees.example", "moc"]
  ];
  for (const [name, expected] of cases) {
    const r = scoreOf(name);
    assert.equal(r.candidate, true, `${name} should be a candidate, scored ${r.score}`);
    assert.equal(r.body.id, expected, `${name} was attributed to ${r.body && r.body.id}`);
    assert.ok(r.reasons.length, `${name} must come with reasons`);
  }
});

test("innocent names that merely share letters are left alone", () => {
  const innocent = [
    "headband.example",
    "goodtalk.example",
    "oddball.example",
    "dbawealth.ch",
    "compost-heap.example",
    "random-site.example",
    "mofongo-recipes.example"
  ];
  for (const name of innocent) {
    const r = scoreOf(name);
    assert.equal(r.candidate, false, `${name} should not be a candidate, scored ${r.score}: ${r.reasons.join("; ")}`);
  }
});

test("the strongest signal is an official domain used as a label", () => {
  const r = scoreOf("moi.gov.kw.secure-pay.example");
  assert.ok(r.score >= 90, `expected a high score, got ${r.score}`);
  assert.ok(r.reasons.some((x) => x.includes("carries the official domain")));
});

test("swapped characters are read back to the brand", () => {
  assert.equal(deleet("dba0nline"), "dbaonline");
  assert.equal(deleet("dem0banka"), "demobanka");
  assert.equal(deleet("rnoi"), "moi");
  assert.equal(tokenHit("dem0banka-kw.example", "demobanka").how, "character-swap");
});

test("scoring is pure and repeatable", () => {
  const first = scoreOf("demobankb-verify.xyz");
  const second = scoreOf("demobankb-verify.xyz");
  assert.deepEqual(first.reasons, second.reasons);
  assert.equal(first.score, second.score);
  const ordered = rank([scoreOf("demobankakuwait.example"), scoreOf("moi.gov.kw.pay.example")]);
  assert.equal(ordered[0].name, "moi.gov.kw.pay.example");
});

test("subdomains are matched against their parent domain", () => {
  assert.ok(isUnder("services.moi.gov.kw", "moi.gov.kw"));
  assert.ok(!isUnder("moi.gov.kw.example", "moi.gov.kw"));
});

test("an innocent name is looked at once and never scored again", () => {
  const found = [{ name: "headband.example" }, { name: "random-site.example" }];
  const first = evaluate(found, bodies, []);
  assert.equal(first.candidates.length, 0);
  assert.equal(first.seen.length, 2, "both names are recorded as seen");
  const second = evaluate(found, bodies, first.seen);
  assert.equal(second.candidates.length, 0);
});

test("a candidate is not lost when no review queue received it", () => {
  const found = [{ name: "moi-kw-fines.example" }, { name: "demobankb-verify.xyz" }];
  const first = evaluate(found, bodies, []);
  assert.equal(first.candidates.length, 2);
  const again = evaluate(found, bodies, first.seen);
  assert.equal(again.candidates.length, 2, "an undelivered candidate must come back on the next run");
});

test("once a queue has a candidate, it is not raised twice", () => {
  const found = [{ name: "moi-kw-fines.example" }, { name: "demobankb-verify.xyz" }];
  const first = evaluate(found, bodies, []);
  const afterDelivery = markDelivered(first.seen, first.candidates);
  const second = evaluate(found, bodies, afterDelivery);
  assert.equal(second.candidates.length, 0, "a delivered candidate must not be raised again");
});

test("the same name twice in one run is raised once", () => {
  const found = [{ name: "demobankakuwait.example" }, { name: "demobankakuwait.example" }];
  assert.equal(evaluate(found, bodies, []).candidates.length, 1);
});

test("queries cover every real brand in the registry and never a sample", () => {
  const queries = queriesFor(bodies);
  for (const body of bodies.filter((b) => b.sample)) {
    for (const token of body.tokens) {
      assert.ok(!queries.some((q) => q.includes(token)), `the fictional brand ${token} of ${body.id} must not be queried`);
    }
  }
  assert.ok(!realBodies(bodies).some((b) => b.sample), "the watch only reads real bodies");
  for (const body of realBodies(bodies)) {
    for (const token of body.tokens) {
      assert.ok(
        queries.some((q) => q.includes(token)),
        `no query covers the brand ${token} of ${body.id}`
      );
    }
  }
});

test("the public state file holds hashes and nothing else", () => {
  const seen = loadSeen();
  assert.equal(seen.schema, "asli.seen.v1");
  assert.ok(Array.isArray(seen.hashes));
  for (const hash of seen.hashes) {
    assert.match(hash, /^[0-9a-f]{16}$/, `${hash} is not a plain hash`);
  }
  const raw = readFileSync(join(ROOT, "watch/seen.json"), "utf8");
  assert.doesNotMatch(raw, /[a-z0-9-]+\.(com|net|org|kw|example|top|xyz|dev|app|info)/i, "a name leaked into the public state file");
});

test("hashing a name gives a short stable value that hides it", () => {
  const hash = hashName("moi-kw-fines.example");
  assert.match(hash, /^[0-9a-f]{16}$/);
  assert.equal(hash, hashName("MOI-KW-FINES.EXAMPLE."), "hashing must ignore case and a trailing dot");
  assert.ok(!hash.includes("moi"));
});

test("each run starts where the last one stopped, so every brand gets a turn", () => {
  assert.deepEqual(rotate(["a", "b", "c", "d"], 0), ["a", "b", "c", "d"]);
  assert.deepEqual(rotate(["a", "b", "c", "d"], 2), ["c", "d", "a", "b"]);
  assert.deepEqual(rotate(["a", "b", "c", "d"], 6), ["c", "d", "a", "b"], "the cursor wraps around");
  assert.deepEqual(rotate([], 3), []);
});

test("the public state records how the source behaved, and still no names", () => {
  const seen = loadSeen();
  if (seen.lastRun) {
    assert.ok(["ok", "degraded", "down", "idle", "fixture"].includes(seen.lastRun.health), `unknown health ${seen.lastRun.health}`);
    assert.equal(typeof seen.lastRun.queriesRun, "number");
  }
  assert.equal(typeof (seen.cursor ?? 0), "number");
});
