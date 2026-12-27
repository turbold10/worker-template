import { env, exports } from "cloudflare:workers";
import { beforeAll, expect, it } from "vite-plus/test";

const migrations = import.meta.glob<string>("../drizzle/*.sql", {
	query: "?raw",
	import: "default",
	eager: true,
});

beforeAll(async () => {
	const statements = Object.values(migrations).flatMap((sql) =>
		sql.split("--> statement-breakpoint"),
	);
	await env.DB.batch(statements.map((statement) => env.DB.prepare(statement)));
});

const graphql = (query: string): Promise<Response> =>
	exports.default.fetch("https://example.com/graphql", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ query }),
	});

it("creates a student and lists it", async () => {
	await graphql(`
		mutation {
			createStudent(input: { name: "Bat", age: 20, phone: "99112233" }) {
				id
			}
		}
	`);

	const response = await graphql(`
		{
			students {
				name
				age
				phone
			}
		}
	`);

	expect(await response.json()).toEqual({
		data: { students: [{ name: "Bat", age: 20, phone: "99112233" }] },
	});
});
