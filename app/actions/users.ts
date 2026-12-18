"use server";

import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import bcrypt from "bcryptjs";

export type UserState = {
  errors?: {
    username?: string;
    password?: string;
    confirmPassword?: string;
  };
  values?: {
    username?: string;
    name?: string;
    password?: string;
    confirmPassword?: string;
  };
};

export const registerUser = async (
  prevState: UserState,
  formData: FormData,
): Promise<UserState> => {
  const username = (formData.get("username") as string)?.trim();
  const name = (formData.get("name") as string)?.trim();
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirmPassword") as string;

  const passwordHash = await bcrypt.hash(password, 10);

  // const errors = {
  //   username: "",
  //   password: "",
  //   confirmPassword: "",
  // };

  const errors: UserState["errors"] = {};

  if (!username || username.length < 4) {
    errors.username = "Username must be atleast 4 characters";
  }
  if (!password || password.length < 4) {
    errors.password = "Password field must be atleast 4 characters";
  }
  if (!confirmPassword || confirmPassword !== password) {
    errors.confirmPassword = "Passwords does not match, try again";
  }
  const existingUser = await db.query.users.findFirst({
    where: eq(users?.username, username),
  });

  if (existingUser) {
    errors.username = "Username already exist";
  }

  if (Object.keys(errors).length > 0) {
    return { errors, values: { username, name, password, confirmPassword } };
  }

  await db.insert(users).values({ username, name, passwordHash });
  redirect("/login");
};
