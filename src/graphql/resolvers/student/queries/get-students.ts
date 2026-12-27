import { db } from "../../../../db/client.ts";
import { studentTable } from "../../../../db/schema/student.ts";
import type { QueryResolvers } from "../../../generated/types.ts";

export const getStudents: QueryResolvers["getStudents"] = () => db.select().from(studentTable);
