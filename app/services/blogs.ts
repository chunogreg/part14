// const blogs = [
//   {
//     id: 2,
//     title: "Go To Statement Considered Harmful",
//     author: "Edsger W. Dijkstra",
//     url: "http://www.u.arizona.edu/~rubinson/copyright_violations/Go_To_Considered_Harmful.html",
//     likes: 14,
//   },

//   {
//     id: 3,
//     title: "The Best Way to Handle Negative Customer Feedback",
//     author: "Aja Frost",
//     url: "https://hubspot.com",
//     likes: 6,
//   },
//   {
//     id: 1,
//     title: "TDD harms architecture",
//     author: "Robert C. Martin",
//     url: "http://blog.cleancoder.com/uncle-bob/2017/03/03/TDD-Harms-Architecture…",
//     likes: 17,
//   },
// ];

// let nextId = 4;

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
  likes: number,
) => {
  // const user = await db.query.users.findFirst({ orderBy: sql`RANDOM()` });
  const user = await getCurrentUser();

  if (!user) throw new Error("User not logged in");
  await db.insert(blogs).values({ title, author, url, likes, userId: user.id });
};
