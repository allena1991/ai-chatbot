import { expect, test } from "@playwright/test";
import type { Document } from "@/lib/db/schema";
import { getDocumentTimestampByIndex } from "@/lib/utils";

const documents: Document[] = [
  {
    id: "document-id",
    title: "Draft",
    content: "First version",
    kind: "text",
    userId: "user-id",
    createdAt: new Date("2025-01-01T00:00:00Z"),
  },
];

test("returns the timestamp of an existing document version", () => {
  expect(getDocumentTimestampByIndex(documents, 0)).toBe(
    documents[0].createdAt
  );
});

for (const { name, versions, index } of [
  { name: "an empty version list", versions: [], index: 0 },
  {
    name: "an index equal to the version count",
    versions: documents,
    index: 1,
  },
  { name: "an index beyond the version count", versions: documents, index: 2 },
  { name: "a negative index", versions: documents, index: -1 },
]) {
  test(`falls back to the current time for ${name}`, () => {
    const before = Date.now();
    const timestamp = getDocumentTimestampByIndex(versions, index);

    expect(timestamp.getTime()).toBeGreaterThanOrEqual(before);
    expect(timestamp.getTime()).toBeLessThanOrEqual(Date.now());
  });
}
