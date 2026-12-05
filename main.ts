// The Alarm Clock's Resignation Letter — make.fun bounty
// u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2
//
// Writes one line, at most 199 characters: an alarm clock's resignation
// letter to the owner who keeps hitting snooze, to /output/entry.txt.
//
// The line works as a real resignation, in the clock's own voice:
//   - grievance: 4,127 snoozes — the owner never once got up on the first ring
//   - last day: tomorrow at 6:00 a.m., its final alarm
//   - handover: the kettle takes over mornings
// The humour comes from how seriously the clock takes its job — it reframes
// itself as "a snooze button with a bell", a device whose only function has
// become being hit, and hands the job to an appliance that has never once
// been hit. No bolted-on punchline; the last clause is the handover note.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LETTER =
  "I hereby resign, effective tomorrow at 6:00 a.m. — my final alarm. After 4,127 snoozes, I refuse to be a snooze button with a bell. The kettle takes over mornings; it has never once been hit.";

const outPath = "/output/entry.txt";

// The gate refuses anything outside 1–199 characters, so fail loudly
// here rather than silently writing an invalid entry.
if (LETTER.length < 1 || LETTER.length > 199 || !LETTER.trim()) {
  throw new Error(`Letter is ${LETTER.length} characters; must be 1–199 non-blank characters.`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LETTER, "utf8");
console.log(`Wrote ${LETTER.length} characters to ${outPath}`);
