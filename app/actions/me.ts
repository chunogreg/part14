"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "../services/session";

import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { db } from "@/db";

export const generateToken = async () => {
  const user = await getCurrentUser();

  if (!user) {
    return;
  }
  const token = crypto.randomUUID();

  await db
    .update(users)
    .set({ token })
    .where(eq(users.username, user.username));
  revalidatePath("/me");
};
