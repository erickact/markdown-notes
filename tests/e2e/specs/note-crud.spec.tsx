import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import App from "../../../src/App";
import { Provider } from "../../../src/components/ui/provider";
import { NotePage } from "../pages/NotePage";

/**
 * Wrapper component that provides necessary context for the App
 */
function AppWithProviders() {
	return (
		<Provider>
			<App />
		</Provider>
	);
}

describe("Note CRUD Operations", () => {
	describe("Create Note", () => {
		it("should create a new note from the header button", async () => {
			render(<AppWithProviders />);

			// Initially should show "No note selected"
			await expect
				.element(NotePage.locators.noNoteSelectedText())
				.toBeVisible();

			// Create a new note using the header button
			await NotePage.createNote();

			// Editor should appear with default title
			await expect.element(NotePage.locators.noteTitleInput()).toBeVisible();
			await expect
				.element(NotePage.locators.noteTitleInput())
				.toHaveValue("Untitled Note");
		});

		it("should create a new note from empty state button", async () => {
			render(<AppWithProviders />);

			// Click the "Create a new note" button
			await NotePage.createNoteFromEmptyState();

			// Editor should appear
			await expect.element(NotePage.locators.noteTitleInput()).toBeVisible();
		});
	});

	describe("Edit Note", () => {
		it("should update note title", async () => {
			render(<AppWithProviders />);

			// Create a note first
			await NotePage.createNote();

			// Update the title
			await NotePage.setNoteTitle("Test Note Title");

			// Title should be updated in the input
			await expect
				.element(NotePage.locators.noteTitleInput())
				.toHaveValue("Test Note Title");

			// Title should appear in the sidebar
			await expect.element(page.getByText("Test Note Title")).toBeVisible();
		});

		it("should update note content and show preview", async () => {
			render(<AppWithProviders />);

			// Create a note
			await NotePage.createNote();

			// Add markdown content
			await NotePage.setNoteContent("# Hello World");

			// Preview should show the rendered markdown as h1
			await expect
				.element(page.getByRole("heading", { name: "Hello World" }))
				.toBeVisible();
		});

		it("should add and display tags", async () => {
			render(<AppWithProviders />);

			// Create a note
			await NotePage.createNote();

			// Add a tag
			await NotePage.addTag("mytag");

			// Tag should be visible
			await expect.element(page.getByText("mytag").first()).toBeVisible();
		});
	});

	describe("Search Notes", () => {
		it("should filter notes by search query", async () => {
			render(<AppWithProviders />);

			// Create first note
			await NotePage.createNote();
			await NotePage.setNoteTitle("First Note");

			// Create second note
			await NotePage.createNote();
			await NotePage.setNoteTitle("Second Note");

			// Search for "First"
			await NotePage.searchNotes("First");

			// Should show only the first note
			await expect.element(page.getByText("First Note")).toBeVisible();
		});
	});

	describe("Note Persistence", () => {
		it("should show notes count in sidebar", async () => {
			render(<AppWithProviders />);

			// Create first note
			await NotePage.createNote();

			// Create second note
			await NotePage.createNote();

			// Check notes count
			await expect.element(page.getByText("2 notes:")).toBeVisible();
		});
	});
});
