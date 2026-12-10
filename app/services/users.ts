import { blogs, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { db } from "@/db";

export const getUsers = () => {
  return db.query.users.findMany();
};

export const getUserWithBlogs = async (username: string) => {
  return db.query.users.findFirst({
    where: eq(users.username, username),
    with: { blogs: true },
  });
};
