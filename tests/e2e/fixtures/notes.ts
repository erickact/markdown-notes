/**
 * Sample note data for E2E tests.
 */
export const sampleNotes = {
	basic: {
		title: "Test Note",
		content: "This is a test note content.",
		tags: ["test", "sample"],
	},
	markdown: {
		title: "Markdown Demo",
		content: `# Heading 1
## Heading 2

This is a paragraph with **bold** and *italic* text.

- List item 1
- List item 2
- List item 3

\`\`\`javascript
const hello = "world";
\`\`\`
`,
		tags: ["markdown", "demo"],
	},
	empty: {
		title: "",
		content: "",
		tags: [],
	},
	withTags: {
		title: "Tagged Note",
		content: "A note with multiple tags for filtering tests.",
		tags: ["work", "important", "todo"],
	},
};

/**
 * Helper to create note data with custom overrides.
 */
export function createNoteData(
	overrides: Partial<(typeof sampleNotes)["basic"]> = {},
) {
	return {
		...sampleNotes.basic,
		...overrides,
	};
}
