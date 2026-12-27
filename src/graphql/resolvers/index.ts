import type { Resolvers } from "../generated/types.ts";
import { createStudent } from "./student/mutations/create-student.ts";
import { getStudents } from "./student/queries/get-students.ts";
import { getStudentById } from "./student/queries/get-student-by-id.ts";

export const resolvers: Resolvers = {
	Query: { getStudents, getStudentById },
	Mutation: { createStudent },
};
