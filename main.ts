import { mkdir, writeFile } from "node:fs/promises";

// Candidate angles stormed before choosing:
// 1. the alarm filed for PTO and the bus seconded the motion
// 2. the snooze button unionised and demanded weekends
// 3. the GPS took the scenic route through my childhood
// 4. the cat sat on the calendar and deleted Tuesday
// 5. the shower sang an encore; leaving mid-performance felt rude
// 6. the lift stopped at every floor to gossip
// 7. my left and right shoes were in a custody dispute
// 8. one traffic light was personally offended by my car
// The modal field entry is a plain traffic/alarm excuse. The published
// judge brief instead rewards an App Store description, so the winner
// frames the excuse as the product of a one-tap app: benefit first,
// a concrete quoted excuse as proof, and a download invitation last.
// Revision: naming the tone picker makes the app concrete rather than a
// vague excuse generator, and the three verbs show the whole flow.
const listing =
  "LateLine: pick a tone, tap once, send a boss-ready excuse — “My alarm filed for PTO and my bus seconded the motion” — before your coffee cools. Download free.";

const encoder = new TextEncoder();
const byteCount = encoder.encode(listing).length;
const characterCount = [...listing].length;

if (characterCount > 160) {
  throw new Error(`listing is ${characterCount} characters, limit is 160`);
}
if (listing.includes("\n")) {
  throw new Error("listing must stay on one line");
}
if (!listing.startsWith("LateLine:")) {
  throw new Error("listing must open with the app name and its benefit");
}

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", `${listing}\n`, "utf8");
console.log(`${characterCount} characters, ${byteCount} bytes: ${listing}`);
