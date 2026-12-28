"use strict";
const assert = require("node:assert/strict");
const knowledge = require("./knowledge.js");
const logic = require("./logic.js");
assert.deepEqual(logic.estimate80(1000), { ok: true, amount: 800 });
assert.deepEqual(logic.estimate80(0), { ok: true, amount: 0 });
assert.equal(logic.estimate80(123.45).amount, 98.76);
for (const value of [-1, NaN, Infinity, "1000", null, 1000001])
  assert.equal(logic.estimate80(value).ok, false);
assert.equal(logic.findTopic(knowledge.topics, "missing"), null);
assert.equal(new Set(knowledge.topics.map(t => t.id)).size, knowledge.topics.length);
for (const t of knowledge.topics) {
  assert.ok(t.title && t.intro && t.example && t.steps.length && t.questions.length);
  for (const key of t.sources) {
    assert.ok(knowledge.labels[key], "Missing source label: " + key);
    assert.ok(/^https:\/\/(www\.acc\.co\.nz|www\.legislation\.govt\.nz)\//.test(knowledge.sources[key]), "Unexpected source: " + key);
  }
}
console.log("ACC Clarity Hub tests passed");

const fs = require("node:fs");
const path = require("node:path");
for (const page of ["index.html", "tool.html", "guides.html", "privacy.html", "support.html", "terms.html"]) {
  const html = fs.readFileSync(path.join(__dirname, page), "utf8");
  assert.ok(html.includes('id="main"'), "Missing main target: " + page);
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const ref = match[1];
    if (/^(https?:|mailto:|tel:)/.test(ref)) continue;
    const [file, anchor] = ref.split("#");
    const target = path.join(__dirname, file || page);
    assert.ok(fs.existsSync(target), "Missing local target: " + page + " -> " + ref);
    if (anchor) assert.ok(fs.readFileSync(target, "utf8").includes('id="' + anchor + '"'), "Missing anchor: " + ref);
  }
}
console.log("Local links and anchors passed");
