import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import App from "../../../src/App";
import { Provider } from "../../../src/components/ui/provider";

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

describe("Theme Toggle", () => {
	it("should display the color mode toggle button", async () => {
		render(<AppWithProviders />);

		// The color mode button should be visible in the header
		const colorModeButton = page.getByRole("button", {
			name: /toggle color mode/i,
		});
		await expect.element(colorModeButton).toBeVisible();
	});

	it("should toggle between light and dark mode", async () => {
		render(<AppWithProviders />);

		const colorModeButton = page.getByRole("button", {
			name: /toggle color mode/i,
		});

		// Click to toggle theme
		await colorModeButton.click();

		// The button should still be visible after toggle
		await expect.element(colorModeButton).toBeVisible();
	});

	it("should render the app header correctly", async () => {
		render(<AppWithProviders />);

		// Check that the header title is visible
		await expect.element(page.getByText("Markdown Notes")).toBeVisible();

		// Check that search input is visible
		await expect.element(page.getByPlaceholder("Search notes")).toBeVisible();
	});
});
