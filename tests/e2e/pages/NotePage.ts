import { page, userEvent } from "vitest/browser";

/**
 * Page Object for interacting with notes in the app.
 * Used with vitest-browser-react component testing.
 */
export const NotePage = {
	/**
	 * Locators for common elements
	 */
	locators: {
		/** Header title */
		headerTitle: () => page.getByText("Markdown Notes"),

		/** Create note button (plus icon) */
		createNoteButton: () => page.getByRole("button", { name: "Create note" }),

		/** Search input */
		searchInput: () => page.getByPlaceholder("Search notes"),

		/** Note title input in editor */
		noteTitleInput: () => page.getByPlaceholder("Add title..."),

		/** Note content textarea */
		noteContentTextarea: () =>
			page.getByPlaceholder("Write your markdown content here"),

		/** Tag input */
		tagInput: () => page.getByPlaceholder("Add tag..."),

		/** Create note button (empty state) */
		createNoteEmptyButton: () =>
			page.getByRole("button", { name: "Create a new note" }),

		/** No note selected text */
		noNoteSelectedText: () => page.getByText("No note selected"),

		/** Filter by tags label */
		filterByTagsLabel: () => page.getByText("Filter by tags:"),

		/** Preview placeholder */
		previewPlaceholder: () => page.getByText("Preview will appear here…"),
	},

	/**
	 * Actions
	 */
	async createNote() {
		await this.locators.createNoteButton().click();
	},

	async createNoteFromEmptyState() {
		await this.locators.createNoteEmptyButton().click();
	},

	async setNoteTitle(title: string) {
		const input = this.locators.noteTitleInput();
		await input.clear();
		await userEvent.type(input, title);
	},

	async setNoteContent(content: string) {
		const textarea = this.locators.noteContentTextarea();
		await textarea.clear();
		await userEvent.type(textarea, content);
	},

	async addTag(tag: string) {
		const input = this.locators.tagInput();
		await userEvent.type(input, tag);
		await userEvent.keyboard("{Enter}");
	},

	async searchNotes(query: string) {
		const input = this.locators.searchInput();
		await input.clear();
		await userEvent.type(input, query);
	},

	async selectNoteByTitle(title: string) {
		await page.getByText(title).click();
	},
};
