import { type Website } from "@/db/types";

const extraFieldPrefix = "website-extra-";

// The form already has the main "website" field, so extras start at 2.
export function extraFieldName(index: number): string {
	return `${extraFieldPrefix}${index + 2}`;
}

export function toExtraFields(
	extras: Array<Website> | null | undefined,
): Record<string, string> {
	return Object.fromEntries(
		(extras ?? []).map(({ url }, index) => [
			extraFieldName(index),
			url ?? "",
		]),
	);
}

export function fromExtraFields(
	formData: object,
	existing: Array<Website> | null | undefined,
): Array<Website> {
	return Object.entries(formData)
		.filter(([key]) => key.startsWith(extraFieldPrefix))
		.map(([, url]) => (typeof url === "string" ? url.trim() : ""))
		.filter(Boolean)
		.map(
			// Keep the label, which the public form does not show.
			(url) => existing?.find((extra) => extra.url === url) ?? { url },
		);
}
