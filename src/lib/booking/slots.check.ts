// Run: npx tsx src/lib/booking/slots.check.ts
import assert from "node:assert";
import { freeSlots, hostDay } from "./slots";
// Mon 2027-01-04 00:00 IST = 2027-01-03T18:30Z. "now" = Sun 2027-01-03 00:00 IST.
const now = Date.parse("2027-01-02T18:30:00Z");
const s = freeSlots(now, [], {});
const mon = s.filter(t => hostDay(t) === "2027-01-04");
assert.equal(mon.length, 10, "10 x 30min slots in 18:00-23:00");
assert.equal(new Date(mon[0]).toISOString(), "2027-01-04T12:30:00.000Z", "first slot 18:00 IST");
assert.ok(!s.some(t => hostDay(t) === "2027-01-03"), "Sunday closed");
// Busy 18:00-19:00 IST blocks 18:00, 18:30, and 19:00 (buffer) -> first free 19:30
const busy = [{ start: Date.parse("2027-01-04T12:30:00Z"), end: Date.parse("2027-01-04T13:30:00Z") }];
const mon2 = freeSlots(now, busy, {}).filter(t => hostDay(t) === "2027-01-04");
assert.equal(new Date(mon2[0]).toISOString(), "2027-01-04T14:00:00.000Z");
// Existing bookings count toward cap
assert.equal(freeSlots(now, [], { "2027-01-04": 3 }).filter(t => hostDay(t) === "2027-01-04").length, 10);
assert.equal(freeSlots(now, [], { "2027-01-04": 4 }).filter(t => hostDay(t) === "2027-01-04").length, 0, "day closes at 4 bookings");
// Min notice: now = Mon 10:00 IST -> slots before 22:00 IST excluded
const late = freeSlots(Date.parse("2027-01-04T04:30:00Z"), [], {}).filter(t => hostDay(t) === "2027-01-04");
assert.ok(late.every(t => t >= Date.parse("2027-01-04T16:30:00Z")));
console.log("slots ok");
