import type { Plugin } from "vite-plus";

export const graphqlAsString: Plugin = {
	name: "graphql-as-string",
	transform(source, id) {
		if (!id.endsWith(".graphql")) {
			return null;
		}
		return { code: `export default ${JSON.stringify(source)};`, map: null };
	},
};
