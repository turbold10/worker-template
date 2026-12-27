import { eq } from "drizzle-orm";
import { db } from "../../../../db/client";
import { studentTable } from "../../../../db/schema/student";
import type { QueryResolvers } from "../../../generated/types";

export const getStudentById: QueryResolvers['getStudentById'] = async (_, { id }) => {

  const [student] = await db.select().from(studentTable).where(eq(studentTable.id, id));

  return student
}