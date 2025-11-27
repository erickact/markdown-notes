import react from "@vitejs/plugin-react-swc";
import { playwright } from "@vitest/browser-playwright";
import viteTsconfigPaths from "vite-tsconfig-paths";
import { defineConfig } from "vitest/config";

export default defineConfig({
	plugins: [react(), viteTsconfigPaths()],
	optimizeDeps: {
		include: [
			"@chakra-ui/react",
			"next-themes",
			"react",
			"react-dom",
			"react-icons/lu",
			"react-icons/fi",
			"react-icons/go",
			"react-markdown",
			"remark-breaks",
			"remark-gfm",
		],
	},
	test: {
		include: ["tests/e2e/**/*.{spec,test}.{ts,tsx}"],
		browser: {
			enabled: true,
			provider: playwright({
				launchOptions: {
					slowMo: process.env.SLOW_MO ? Number(process.env.SLOW_MO) : 0,
				},
			}),
			instances: [{ browser: "chromium" }],
		},
		coverage: {
			enabled: true,
			provider: "v8",
			reporter: ["text", "lcov"],
			reportsDirectory: "./coverage/e2e",
			thresholds: {
				lines: 80,
				statements: 80,
				branches: 80,
				functions: 80,
			},
		},
		setupFiles: ["./tests/e2e/setup/test-env.ts"],
	},
});
