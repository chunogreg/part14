import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { blogs } from "@/db/schema";
import { getCurrentUser } from "./session";

//import { blogs } from '../../db/schema'

export const getBlogs = () => {
  return db.query.blogs.findMany();
};

export const getBlogById = async (id: number) => {
  return db.query.blogs.findFirst({ where: eq(blogs.id, id) });
};

export const like = async (id: number) => {
  const blog = await getBlogById(id);
  if (blog) {
    await db
      .update(blogs)
      .set({ likes: sql`${blogs.likes} + 1` })
      .where(eq(blogs.id, id));
  }
};

export const addBlogs = async (
  title: string,
  author: string,
  url: string,
  // likes: number,
) => {
  // const user = await db.query.users.findFirst({ orderBy: sql`RANDOM()` });
  const user = await getCurrentUser();

  if (!user) throw new Error("User not logged in");
  await db.insert(blogs).values({ title, author, url, userId: user.id });
};
