// Self-check for the demo's one piece of real logic. Run: node verify.js
const assert = require("assert");
const { classifySlip } = require("./slip-logic");

const REAL = "PROMPTPAY-REF-123";
const FAKE = "SOME-OTHER-QR";
const seen = new Set();

// Slip A (real), first scan -> correct; then mark seen (as the app does)
assert.strictEqual(classifySlip(REAL, REAL, seen), "correct");
seen.add(REAL);

// Slip A again -> duplicated
assert.strictEqual(classifySlip(REAL, REAL, seen), "dup");

// Slip B (any other QR) -> fake, regardless of seen state
assert.strictEqual(classifySlip(FAKE, REAL, seen), "fake");

// 🔄 reset wipes the session -> real slip verifies clean again
seen.clear();
assert.strictEqual(classifySlip(REAL, REAL, seen), "correct");

console.log("ok — 4 checks passed");
