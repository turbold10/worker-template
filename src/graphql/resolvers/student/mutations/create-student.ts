import { db } from "../../../../db/client.ts";
import { studentTable } from "../../../../db/schema/student.ts";
import type { MutationResolvers } from "../../../generated/types.ts";

export const createStudent: MutationResolvers["createStudent"] = async (_parent, { input }) => {
	const [student] = await db.insert(studentTable).values({
		...input,
		name: input.name,
	}).returning();

	return student;
};
