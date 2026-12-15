// import { eq } from "drizzle-orm";
import { db } from "@/db";

export const getReadingList = () => {
  return db.query.readingList.findMany();
};

// export const getUserWithBlogs = async (username: string) => {
//   return db.query.users.findFirst({
//     where: eq(users.username, username),
//     with: { blogs: true },
//   });
// };
