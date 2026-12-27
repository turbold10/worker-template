import { createSchema, createYoga } from "graphql-yoga";
import { resolvers } from "./graphql/resolvers/index.ts";
import { typeDefs } from "./graphql/schema/index.ts";

const yoga = createYoga({
	schema: createSchema({ typeDefs, resolvers }),
	graphqlEndpoint: "/graphql",
	fetchAPI: { Response },
	cors: {
		origin: ["https://studio.apollographql.com", "http://localhost:3000"],
		credentials: true,
		allowedHeaders: ["Content-Type", "Authorization"],
		methods: ["POST", "GET", "OPTIONS"],
	},
	landingPage: false,
	graphiql: false,
});

const opensInLocalBrowser = (request: Request): boolean =>
	request.method === "GET" &&
	(request.headers.get("Accept") ?? "").includes("text/html") &&
	["localhost", "127.0.0.1"].includes(new URL(request.url).hostname);

const apolloSandboxUrl = (endpoint: string): string =>
	`https://studio.apollographql.com/sandbox/explorer?endpoint=${encodeURIComponent(endpoint)}`;

export default {
	async fetch(request): Promise<Response> {
		const { pathname } = new URL(request.url);
		if (pathname !== yoga.graphqlEndpoint) {
			return new Response("GraphQL API is at /graphql");
		}
		if (opensInLocalBrowser(request)) {
			return Response.redirect(apolloSandboxUrl(request.url));
		}
		return yoga.fetch(request);
	},
} satisfies ExportedHandler;
