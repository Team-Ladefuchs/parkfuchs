import assert from "node:assert/strict";
import { test } from "node:test";
import { fromExtraFields, toExtraFields } from "@/functions/websiteExtras";

const extras = [
	{ label: "Stadt", url: "https://example.com/a" },
	{ label: "", url: "https://example.com/b" },
];

test("untouched extra sources survive a correction unchanged", () => {
	const formData = { website: "https://example.com", ...toExtraFields(extras) };
	assert.deepEqual(fromExtraFields(formData, extras), extras);
});

test("extra sources can be changed, removed and added", () => {
	const formData = {
		"website-extra-2": "https://example.com/new",
		"website-extra-3": "",
		"website-extra-4": " https://example.com/added ",
	};
	assert.deepEqual(fromExtraFields(formData, extras), [
		{ url: "https://example.com/new" },
		{ url: "https://example.com/added" },
	]);
});

test("missing extra sources are treated as none", () => {
	assert.deepEqual(toExtraFields(null), {});
	assert.deepEqual(fromExtraFields({}, null), []);
});
