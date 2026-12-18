"use server";

import { and, eq } from "drizzle-orm";

import { db } from "@/db";
import { readingList } from "@/db/schema";
import { getCurrentUser } from "./session";
import { revalidatePath } from "next/cache";
import { read } from "fs";

export const getReadingList = async (userId: number) => {
  return db.query.readingList.findMany({
    where: eq(readingList.userId, userId),
    with: { blog: true },
  });
};

export const addToReadingList = async (formData: FormData) => {
  const user = await getCurrentUser();
  if (!user) {
    return;
  }
  const blogId = Number(formData.get("id"));
  await db.insert(readingList).values({ userId: user.id, blogId });
  revalidatePath(`/blog/${blogId}`);
  revalidatePath("/me");
};

export const markAsRead = async (formData: FormData) => {
  const user = await getCurrentUser();
  if (!user) {
    return;
  }
  const blogId = Number(formData.get("id"));

  await db
    .update(readingList)
    .set({ read: true })
    .where(
      and(eq(readingList.userId, user.id), eq(readingList.blogId, blogId)),
    );
  //revalidatePath(`/blog/${blogId}`);
  revalidatePath("/me");
};

// export const getUserWithBlogs = async (username: string) => {
//   return db.query.users.findFirst({
//     where: eq(users.username, username),
//     with: { blogs: true },
//   });
// };
