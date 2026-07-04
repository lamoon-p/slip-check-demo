// Pure decision for the mocked demo — no DOM, no mutation.
// Returns one of: "fake" | "dup" | "correct".
// Caller is responsible for adding the payload to `seen` after a "correct".
function classifySlip(payload, realPayload, seen) {
  if (payload !== realPayload) return "fake";   // not the registered real slip
  if (seen.has(payload)) return "dup";           // real, but scanned already this session
  return "correct";                              // real, first time seen
}
if (typeof module !== "undefined") module.exports = { classifySlip };
