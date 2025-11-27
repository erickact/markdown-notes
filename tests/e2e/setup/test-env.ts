import { afterEach, beforeEach } from "vitest";
import { cleanup } from "vitest-browser-react";

/**
 * Global setup for component tests.
 * Clears localStorage and cleans up rendered components before each test.
 */
beforeEach(() => {
	// Clear localStorage to ensure a clean state
	localStorage.clear();
});

afterEach(() => {
	// Clean up rendered components after each test
	cleanup();
});
