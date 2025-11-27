import { page } from "vitest/browser";

/**
 * Page Object for theme-related interactions.
 * Used with vitest-browser-react component testing.
 */
export const ThemePage = {
	/**
	 * Locators
	 */
	locators: {
		/** Color mode toggle button */
		colorModeButton: () =>
			page.getByRole("button", { name: /toggle color mode/i }),
	},

	/**
	 * Actions
	 */
	async toggleColorMode() {
		await this.locators.colorModeButton().click();
	},
};
