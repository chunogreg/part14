import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/db";
import { users } from "@/db/schema";

export const POST = async (req: NextRequest) => {
  const body = await req.json();
  const { username, name, password } = body;

  const passwordHash = await bcrypt.hash(password, 10);

  const [newUser] = await db
    .insert(users)
    .values({ username, name, passwordHash })
    .returning({ id: users.id, username: users.username, name: users.name });

  //   await registerUser(username, name, password);
  //revalidatePath("/register");
  return NextResponse.json(newUser, { status: 201 });
};
