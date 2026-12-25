import assert from "node:assert/strict";
import { test } from "node:test";
import { ticketValuesSchema } from "@/db/admin.types";

test("tickets with unlabelled extra sources can be approved", () => {
	const values = {
		information: "",
		website: "https://example.com",
		parkingHours: 2,
		useBusLane: false,
		untilMaxMarkingHour: false,
		freeParking: true,
		withEMark: true,
		parkingDisk: false,
		nonePrivileges: false,
		whileCharging: false,
		websiteExtras: [{ url: "https://example.com/b" }],
	};
	assert.deepEqual(ticketValuesSchema.parse(values), values);
});
