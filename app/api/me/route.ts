import { getUserWithBlogs } from "@/app/services/users";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

import { NextRequest, NextResponse } from "next/server";

export const GET = async (req: NextRequest) => {
  const authHeader = req.headers.get("authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const token = authHeader.replace("Bearer ", "").trim();
  const user = await db.query.users.findFirst({
    where: eq(users.token, token),
  });

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 401 });
  }
  const userInfo = await getUserWithBlogs(user.username);

  return NextResponse.json(userInfo);
};
