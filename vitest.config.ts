import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vite-plus";
import { graphqlAsString } from "./graphql-as-string.ts";

export default defineConfig({
	plugins: [cloudflareTest({ config: true }), graphqlAsString],
});
