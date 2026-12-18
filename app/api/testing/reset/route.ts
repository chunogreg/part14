import { db } from "@/db";
import { blogs, readingList, users } from "@/db/schema";
//import { sql } from "drizzle-orm";
import { NextResponse } from "next/server";

export const DELETE = async () => {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "This endpoint is not available in production" },
      { status: 403 },
    );
  }

  await db.delete(readingList);
  await db.delete(blogs);
  await db.delete(users);

  // await db.execute(
  //   sql`TRUNCATE TABLE "readingList", "blogs", "users" RESTART IDENTITY CASCADE;`,
  // );

  return NextResponse.json(
    { Success: "Tables have been deleted" },
    { status: 200 },
  );
};
